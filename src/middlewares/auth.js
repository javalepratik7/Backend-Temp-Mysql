'use strict';

const jwt    = require('jsonwebtoken');
const config = require('../config/env');
const { sendError } = require('../utils/response');
const UserModel     = require('../models/User');

/**
 * Verify Bearer token and attach user to req.user.
 */
const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendError(res, 'Authentication token missing', 401);
    }

    const token = authHeader.slice(7);
    let decoded;
    try {
      decoded = jwt.verify(token, config.jwt.secret);
    } catch {
      return sendError(res, 'Invalid or expired token', 401);
    }

    const user = await UserModel.findById(decoded.id);
    if (!user || !user.is_active) {
      return sendError(res, 'User not found or deactivated', 401);
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

/**
 * Role-based access control middleware factory.
 * Usage: authorize('admin') or authorize('admin', 'manager')
 */
const authorize = (...roles) => (req, res, next) => {
  if (!req.user) return sendError(res, 'Unauthorized', 401);
  if (!roles.includes(req.user.role)) {
    return sendError(res, 'Forbidden: insufficient permissions', 403);
  }
  next();
};

module.exports = { authenticate, authorize };
