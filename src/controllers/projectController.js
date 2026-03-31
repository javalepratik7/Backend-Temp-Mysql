'use strict';

const ProjectModel   = require('../models/Project');
const ActivityLogModel = require('../models/ActivityLog');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const { parsePagination } = require('../utils/pagination');

const ProjectController = {
  list: async (req, res, next) => {
    try {
      const { page, limit, offset } = parsePagination(req.query);
      const { status, priority, search } = req.query;

      // Members can only see their own projects; admins/managers see all
      const ownerId = req.user.role === 'member' ? req.user.id : req.query.ownerId;

      const { rows, total } = await ProjectModel.findAll({ limit, offset, status, priority, ownerId, search });
      return sendPaginated(res, rows, total, page, limit, 'Projects fetched');
    } catch (err) {
      next(err);
    }
  },

  get: async (req, res, next) => {
    try {
      const project = await ProjectModel.findById(req.params.id);
      if (!project) return sendError(res, 'Project not found', 404);
      return sendSuccess(res, { project }, 'Project details');
    } catch (err) {
      next(err);
    }
  },

  create: async (req, res, next) => {
    try {
      const { title, description, status, priority, categoryId, startDate, endDate, budget } = req.body;
      const id = await ProjectModel.create({
        title, description,
        status: status || 'planning',
        priority: priority || 'medium',
        categoryId, ownerId: req.user.id,
        startDate, endDate, budget,
      });

      // Automatically add creator as owner member
      await ProjectModel.addMember(id, req.user.id, 'owner');

      await ActivityLogModel.log({
        userId: req.user.id, entityType: 'project', entityId: id,
        action: 'created', ipAddress: req.ip,
      });

      const project = await ProjectModel.findById(id);
      return sendSuccess(res, { project }, 'Project created', 201);
    } catch (err) {
      next(err);
    }
  },

  update: async (req, res, next) => {
    try {
      const project = await ProjectModel.findById(req.params.id);
      if (!project) return sendError(res, 'Project not found', 404);

      if (req.user.role === 'member' && project.owner_id !== req.user.id) {
        return sendError(res, 'Forbidden', 403);
      }

      const { title, description, status, priority, category_id, start_date, end_date, budget } = req.body;
      await ProjectModel.update(req.params.id, { title, description, status, priority, category_id, start_date, end_date, budget });

      await ActivityLogModel.log({
        userId: req.user.id, entityType: 'project', entityId: req.params.id,
        action: 'updated', ipAddress: req.ip,
      });

      const updated = await ProjectModel.findById(req.params.id);
      return sendSuccess(res, { project: updated }, 'Project updated');
    } catch (err) {
      next(err);
    }
  },

  remove: async (req, res, next) => {
    try {
      const project = await ProjectModel.findById(req.params.id);
      if (!project) return sendError(res, 'Project not found', 404);

      await ProjectModel.deleteById(req.params.id);

      await ActivityLogModel.log({
        userId: req.user.id, entityType: 'project', entityId: req.params.id,
        action: 'deleted', ipAddress: req.ip,
      });

      return sendSuccess(res, null, 'Project deleted');
    } catch (err) {
      next(err);
    }
  },

  getMembers: async (req, res, next) => {
    try {
      const members = await ProjectModel.getMembers(req.params.id);
      return sendSuccess(res, { members }, 'Project members');
    } catch (err) {
      next(err);
    }
  },

  addMember: async (req, res, next) => {
    try {
      const { userId, role } = req.body;
      await ProjectModel.addMember(req.params.id, userId, role);
      return sendSuccess(res, null, 'Member added');
    } catch (err) {
      next(err);
    }
  },

  removeMember: async (req, res, next) => {
    try {
      await ProjectModel.removeMember(req.params.id, req.params.userId);
      return sendSuccess(res, null, 'Member removed');
    } catch (err) {
      next(err);
    }
  },
};

module.exports = ProjectController;
