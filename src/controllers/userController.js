'use strict';

const bcrypt      = require('bcryptjs');
const UserModel   = require('../models/User');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const { parsePagination } = require('../utils/pagination');

const SALT_ROUNDS = 12;

const UserController = {
  list: async (req, res, next) => {
    try {
      const { page, limit, offset } = parsePagination(req.query);
      const { search, role } = req.query;
      const { rows, total } = await UserModel.findAll({ limit, offset, search, role });
      return sendPaginated(res, rows, total, page, limit, 'Users fetched');
    } catch (err) {
      next(err);
    }
  },

  get: async (req, res, next) => {
    try {
      const user = await UserModel.findById(req.params.id);
      if (!user) return sendError(res, 'User not found', 404);
      return sendSuccess(res, { user }, 'User details');
    } catch (err) {
      next(err);
    }
  },

  updateProfile: async (req, res, next) => {
    try {
      const targetId = parseInt(req.params.id, 10);

      // Only admins or the user themselves can update
      if (req.user.role !== 'admin' && req.user.id !== targetId) {
        return sendError(res, 'Forbidden', 403);
      }

      const { name, avatar_url } = req.body;
      await UserModel.update(targetId, { name, avatar_url });

      const user = await UserModel.findById(targetId);
      return sendSuccess(res, { user }, 'Profile updated');
    } catch (err) {
      next(err);
    }
  },

  changePassword: async (req, res, next) => {
    try {
      const targetId = parseInt(req.params.id, 10);
      if (req.user.role !== 'admin' && req.user.id !== targetId) {
        return sendError(res, 'Forbidden', 403);
      }

      const { currentPassword, newPassword } = req.body;
      const userWithHash = await UserModel.findByEmail(req.user.email);

      const valid = await bcrypt.compare(currentPassword, userWithHash.password_hash);
      if (!valid) return sendError(res, 'Current password is incorrect', 400);

      const hash = await bcrypt.hash(newPassword, SALT_ROUNDS);
      await UserModel.updatePassword(targetId, hash);

      return sendSuccess(res, null, 'Password changed successfully');
    } catch (err) {
      next(err);
    }
  },

  setRole: async (req, res, next) => {
    try {
      const { role } = req.body;
      await UserModel.update(req.params.id, { role });
      return sendSuccess(res, null, 'Role updated');
    } catch (err) {
      next(err);
    }
  },

  deactivate: async (req, res, next) => {
    try {
      if (parseInt(req.params.id, 10) === req.user.id) {
        return sendError(res, 'Cannot deactivate your own account', 400);
      }
      await UserModel.update(req.params.id, { is_active: 0 });
      return sendSuccess(res, null, 'User deactivated');
    } catch (err) {
      next(err);
    }
  },

  delete: async (req, res, next) => {
    try {
      if (parseInt(req.params.id, 10) === req.user.id) {
        return sendError(res, 'Cannot delete your own account', 400);
      }
      const user = await UserModel.findById(req.params.id);
      if (!user) return sendError(res, 'User not found', 404);

      await UserModel.deleteById(req.params.id);
      return sendSuccess(res, null, 'User deleted');
    } catch (err) {
      next(err);
    }
  },
};

module.exports = UserController;
