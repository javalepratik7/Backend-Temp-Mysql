'use strict';

const mysql = require('mysql2/promise');
const config = require('./env');
const logger = require('../utils/logger');

let pool = null;

/**
 * Initialize the MySQL connection pool (singleton).
 */
const createPool = () => {
  if (pool) return pool;

  pool = mysql.createPool({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: config.db.name,
    connectionLimit: config.db.connectionLimit,
    waitForConnections: true,
    queueLimit: 0,
    timezone: '+00:00',
    charset: 'utf8mb4',
  });

  logger.info('MySQL connection pool created');
  return pool;
};

/**
 * Test database connectivity on startup.
 */
const testConnection = async () => {
  const db = getPool();
  const conn = await db.getConnection();
  await conn.ping();
  conn.release();
  logger.info(`Connected to MySQL database: ${config.db.name}`);
};

/**
 * Return the singleton pool, initializing it if needed.
 */
const getPool = () => {
  if (!pool) createPool();
  return pool;
};

/**
 * Execute a query and return rows.
 * @param {string} sql
 * @param {Array} params
 */
const query = async (sql, params = []) => {
  const db = getPool();
  const [rows] = await db.execute(sql, params);
  return rows;
};

/**
 * Begin a transaction and return the connection.
 */
const beginTransaction = async () => {
  const db = getPool();
  const conn = await db.getConnection();
  await conn.beginTransaction();
  return conn;
};

/**
 * Commit a transaction and release the connection.
 */
const commitTransaction = async (conn) => {
  await conn.commit();
  conn.release();
};

/**
 * Rollback a transaction and release the connection.
 */
const rollbackTransaction = async (conn) => {
  await conn.rollback();
  conn.release();
};

module.exports = {
  createPool,
  testConnection,
  getPool,
  query,
  beginTransaction,
  commitTransaction,
  rollbackTransaction,
};
