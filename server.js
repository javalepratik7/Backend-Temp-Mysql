'use strict';

require('dotenv').config();

const express      = require('express');
const helmet       = require('helmet');
const cors         = require('cors');
const compression  = require('compression');
const morgan       = require('morgan');

const config       = require('./src/config/env');
const { testConnection } = require('./src/config/database');
const routes       = require('./src/routes');
const errorHandler = require('./src/middlewares/errorHandler');
const { defaultLimiter } = require('./src/middlewares/rateLimiter');
const logger       = require('./src/utils/logger');

const app = express();
 
// -------------------------------------------------------
// Security & global middlewares
// -------------------------------------------------------
app.use(helmet());

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. mobile apps, curl) in dev
    if (!origin || config.server.env === 'development') return callback(null, true);
    if (config.cors.allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error(`CORS policy: origin ${origin} not allowed`));
  },
  credentials: true,
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(compression());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// HTTP request logger
app.use(morgan(config.server.env === 'production' ? 'combined' : 'dev', {
  stream: { write: (msg) => logger.http(msg.trim()) },
}));

// Global rate limiter
app.use(defaultLimiter);

// -------------------------------------------------------
// API Routes
// -------------------------------------------------------
app.use('/api/v1', routes);

// Health check (public)
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', env: config.server.env, timestamp: new Date().toISOString() });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler (must be last)
app.use(errorHandler);

// -------------------------------------------------------
// Bootstrap
// -------------------------------------------------------
const start = async () => {
  try {
    await testConnection();

    const server = app.listen(config.server.port, () => {
      logger.info(`Server running on port ${config.server.port} [${config.server.env}]`);
    });

    // Graceful shutdown
    const shutdown = (signal) => {
      logger.info(`${signal} received. Shutting down gracefully...`);
      server.close(() => {
        logger.info('HTTP server closed.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT',  () => shutdown('SIGINT'));

  } catch (err) {
    logger.error('Failed to start server:', err);
    process.exit(1);
  }
};

start();
