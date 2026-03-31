'use strict';

const TaskModel        = require('../models/Task');
const ActivityLogModel = require('../models/ActivityLog');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const { parsePagination } = require('../utils/pagination');

const TaskController = {
  list: async (req, res, next) => {
    try {
      const { page, limit, offset } = parsePagination(req.query);
      const { status, assignedTo, search } = req.query;
      const projectId = parseInt(req.params.projectId, 10);

      const { rows, total } = await TaskModel.findAll({ projectId, limit, offset, status, assignedTo, search });
      return sendPaginated(res, rows, total, page, limit, 'Tasks fetched');
    } catch (err) {
      next(err);
    }
  },

  get: async (req, res, next) => {
    try {
      const task = await TaskModel.findById(req.params.id);
      if (!task) return sendError(res, 'Task not found', 404);
      return sendSuccess(res, { task }, 'Task details');
    } catch (err) {
      next(err);
    }
  },

  create: async (req, res, next) => {
    try {
      const projectId = parseInt(req.params.projectId, 10);
      const { title, description, status, priority, assignedTo, milestoneId, dueDate, estimatedHours } = req.body;

      const id = await TaskModel.create({
        projectId, milestoneId, title, description,
        status: status || 'todo',
        priority: priority || 'medium',
        assignedTo, createdBy: req.user.id,
        dueDate, estimatedHours,
      });

      await ActivityLogModel.log({
        userId: req.user.id, entityType: 'task', entityId: id,
        action: 'created', ipAddress: req.ip,
      });

      const task = await TaskModel.findById(id);
      return sendSuccess(res, { task }, 'Task created', 201);
    } catch (err) {
      next(err);
    }
  },

  update: async (req, res, next) => {
    try {
      const task = await TaskModel.findById(req.params.id);
      if (!task) return sendError(res, 'Task not found', 404);

      const { title, description, status, priority, assigned_to, due_date, estimated_hours, actual_hours, milestone_id } = req.body;
      await TaskModel.update(req.params.id, { title, description, status, priority, assigned_to, due_date, estimated_hours, actual_hours, milestone_id });

      await ActivityLogModel.log({
        userId: req.user.id, entityType: 'task', entityId: req.params.id,
        action: 'updated', meta: { newStatus: status }, ipAddress: req.ip,
      });

      const updated = await TaskModel.findById(req.params.id);
      return sendSuccess(res, { task: updated }, 'Task updated');
    } catch (err) {
      next(err);
    }
  },

  remove: async (req, res, next) => {
    try {
      const task = await TaskModel.findById(req.params.id);
      if (!task) return sendError(res, 'Task not found', 404);

      await TaskModel.deleteById(req.params.id);

      await ActivityLogModel.log({
        userId: req.user.id, entityType: 'task', entityId: req.params.id,
        action: 'deleted', ipAddress: req.ip,
      });

      return sendSuccess(res, null, 'Task deleted');
    } catch (err) {
      next(err);
    }
  },
};

module.exports = TaskController;
