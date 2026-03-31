'use strict';

const rateLimit = require('express-rate-limit');
const config    = require('../config/env');
const { sendError } = require('../utils/response');

const defaultLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max     : config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders  : false,
  handler: (_req, res) => sendError(res, 'Too many requests, please try again later', 429),
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max     : 10,
  standardHeaders: true,
  legacyHeaders  : false,
  handler: (_req, res) => sendError(res, 'Too many login attempts, please try again later', 429),
});

module.exports = { defaultLimiter, authLimiter };
