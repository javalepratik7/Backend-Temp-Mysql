'use strict';

const AuthService    = require('../services/authService');
const { sendSuccess, sendError } = require('../utils/response');

const AuthController = {
  register: async (req, res, next) => {
    try {
      const { name, email, password, role } = req.body;
      const user = await AuthService.register({ name, email, password, role });
      return sendSuccess(res, { user }, 'Registration successful', 201);
    } catch (err) {
      next(err);
    }
  },

  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login({ email, password });
      return sendSuccess(res, result, 'Login successful');
    } catch (err) {
      next(err);
    }
  },

  refresh: async (req, res, next) => {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) return sendError(res, 'Refresh token required', 400);
      const accessToken = await AuthService.refreshAccess(refreshToken);
      return sendSuccess(res, { accessToken }, 'Token refreshed');
    } catch (err) {
      next(err);
    }
  },

  logout: async (req, res, next) => {
    try {
      const { refreshToken } = req.body;
      if (refreshToken) await AuthService.revokeRefreshToken(refreshToken);
      return sendSuccess(res, null, 'Logged out successfully');
    } catch (err) {
      next(err);
    }
  },

  me: async (req, res) => {
    return sendSuccess(res, { user: req.user }, 'User profile');
  },
};

module.exports = AuthController;
