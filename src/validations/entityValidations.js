'use strict';

const { body, param } = require('express-validator');

const projectValidation = {
  create: [
    body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 255 }),
    body('description').optional().trim(),
    body('status').optional().isIn(['planning','active','on_hold','completed','cancelled']),
    body('priority').optional().isIn(['low','medium','high','critical']),
    body('categoryId').optional().isInt({ min: 1 }),
    body('startDate').optional().isISO8601().withMessage('startDate must be a valid date'),
    body('endDate').optional().isISO8601().withMessage('endDate must be a valid date'),
    body('budget').optional().isFloat({ min: 0 }),
  ],

  update: [
    param('id').isInt({ min: 1 }),
    body('title').optional().trim().notEmpty().isLength({ max: 255 }),
    body('description').optional().trim(),
    body('status').optional().isIn(['planning','active','on_hold','completed','cancelled']),
    body('priority').optional().isIn(['low','medium','high','critical']),
    body('category_id').optional().isInt({ min: 1 }),
    body('start_date').optional().isISO8601(),
    body('end_date').optional().isISO8601(),
    body('budget').optional().isFloat({ min: 0 }),
  ],

  addMember: [
    body('userId').isInt({ min: 1 }).withMessage('Valid userId required'),
    body('role').optional().isIn(['owner','contributor','viewer']),
  ],
};

const taskValidation = {
  create: [
    body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 255 }),
    body('description').optional().trim(),
    body('status').optional().isIn(['todo','in_progress','review','done','cancelled']),
    body('priority').optional().isIn(['low','medium','high','critical']),
    body('assignedTo').optional().isInt({ min: 1 }),
    body('milestoneId').optional().isInt({ min: 1 }),
    body('dueDate').optional().isISO8601(),
    body('estimatedHours').optional().isFloat({ min: 0 }),
  ],
  update: [
    param('id').isInt({ min: 1 }),
    body('title').optional().trim().notEmpty().isLength({ max: 255 }),
    body('status').optional().isIn(['todo','in_progress','review','done','cancelled']),
    body('priority').optional().isIn(['low','medium','high','critical']),
    body('assigned_to').optional().isInt({ min: 1 }),
    body('due_date').optional().isISO8601(),
    body('estimated_hours').optional().isFloat({ min: 0 }),
    body('actual_hours').optional().isFloat({ min: 0 }),
  ],
};

const productValidation = {
  create: [
    body('projectId').isInt({ min: 1 }).withMessage('Valid projectId required'),
    body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 255 }),
    body('sku').optional().trim().isLength({ max: 100 }),
    body('description').optional().trim(),
    body('stage').optional().isIn(['ideation','concept','design','prototype','testing','launch','post_launch']),
    body('categoryId').optional().isInt({ min: 1 }),
    body('price').optional().isFloat({ min: 0 }),
    body('targetMarket').optional().trim().isLength({ max: 255 }),
  ],
  update: [
    param('id').isInt({ min: 1 }),
    body('name').optional().trim().notEmpty().isLength({ max: 255 }),
    body('sku').optional().trim().isLength({ max: 100 }),
    body('stage').optional().isIn(['ideation','concept','design','prototype','testing','launch','post_launch']),
    body('category_id').optional().isInt({ min: 1 }),
    body('price').optional().isFloat({ min: 0 }),
    body('target_market').optional().trim().isLength({ max: 255 }),
  ],
};

const userValidation = {
  updateProfile: [
    param('id').isInt({ min: 1 }),
    body('name').optional().trim().notEmpty().isLength({ max: 100 }),
    body('avatar_url').optional().isURL(),
  ],
  changePassword: [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword')
      .isLength({ min: 8 })
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])/)
      .withMessage('New password must meet complexity requirements'),
  ],
  setRole: [
    param('id').isInt({ min: 1 }),
    body('role').isIn(['admin','manager','member']).withMessage('Invalid role'),
  ],
};

module.exports = { projectValidation, taskValidation, productValidation, userValidation };
