'use strict';

const bcrypt      = require('bcryptjs');
const jwt         = require('jsonwebtoken');
const config      = require('../config/env');
const UserModel   = require('../models/User');
const db          = require('../config/database');

const SALT_ROUNDS = 12;

const AuthService = {
  /**
   * Hash a plain-text password.
   */
  hashPassword: (plain) => bcrypt.hash(plain, SALT_ROUNDS),

  /**
   * Compare plain-text against hash.
   */
  verifyPassword: (plain, hash) => bcrypt.compare(plain, hash),

  /**
   * Issue a signed access token.
   */
  signAccessToken: (user) =>
    jwt.sign({ id: user.id, role: user.role }, config.jwt.secret, { expiresIn: config.jwt.expiresIn }),

  /**
   * Issue a signed refresh token and persist it.
   */
  signRefreshToken: async (user) => {
    const token = jwt.sign({ id: user.id }, config.jwt.refreshSecret, { expiresIn: config.jwt.refreshExpiresIn });

    // Calculate expiry date
    const decoded   = jwt.decode(token);
    const expiresAt = new Date(decoded.exp * 1000).toISOString().slice(0, 19).replace('T', ' ');

    await db.query(
      'INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (?, ?, ?)',
      [user.id, token, expiresAt]
    );

    return token;
  },

  /**
   * Validate a refresh token and return the user id.
   */
  verifyRefreshToken: async (token) => {
    let decoded;
    try {
      decoded = jwt.verify(token, config.jwt.refreshSecret);
    } catch {
      return null;
    }

    const rows = await db.query(
      'SELECT * FROM refresh_tokens WHERE token = ? AND expires_at > NOW()',
      [token]
    );
    if (!rows.length) return null;

    return decoded.id;
  },

  /**
   * Revoke a refresh token (logout).
   */
  revokeRefreshToken: async (token) => {
    await db.query('DELETE FROM refresh_tokens WHERE token = ?', [token]);
  },

  /**
   * Register a new user.
   */
  register: async ({ name, email, password, role }) => {
    const existing = await UserModel.findByEmail(email);
    if (existing) {
      const err = new Error('Email already in use');
      err.statusCode = 409;
      err.expose = true;
      throw err;
    }

    const passwordHash = await AuthService.hashPassword(password);
    const id = await UserModel.create({ name, email, passwordHash, role });
    return UserModel.findById(id);
  },

  /**
   * Authenticate with email/password. Returns tokens.
   */
  login: async ({ email, password }) => {
    const user = await UserModel.findByEmail(email);
    if (!user || !user.is_active) {
      const err = new Error('Invalid email or password');
      err.statusCode = 401;
      err.expose = true;
      throw err;
    }

    const match = await AuthService.verifyPassword(password, user.password_hash);
    if (!match) {
      const err = new Error('Invalid email or password');
      err.statusCode = 401;
      err.expose = true;
      throw err;
    }

    await UserModel.update(user.id, { last_login_at: new Date().toISOString().slice(0, 19).replace('T', ' ') });

    const accessToken  = AuthService.signAccessToken(user);
    const refreshToken = await AuthService.signRefreshToken(user);

    return { accessToken, refreshToken, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
  },

  /**
   * Refresh access token using a valid refresh token.
   */
  refreshAccess: async (refreshToken) => {
    const userId = await AuthService.verifyRefreshToken(refreshToken);
    if (!userId) {
      const err = new Error('Invalid or expired refresh token');
      err.statusCode = 401;
      err.expose = true;
      throw err;
    }

    const user = await UserModel.findById(userId);
    if (!user || !user.is_active) {
      const err = new Error('User not found or deactivated');
      err.statusCode = 401;
      err.expose = true;
      throw err;
    }

    return AuthService.signAccessToken(user);
  },
};

module.exports = AuthService;
