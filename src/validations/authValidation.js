'use strict';

const { body } = require('express-validator');

const authValidation = {
  register: [
    body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
    body('email').trim().isEmail().withMessage('Valid email required').normalizeEmail(),
    body('password')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])/)
      .withMessage('Password must contain uppercase, lowercase, number, and special character'),
    body('role').optional().isIn(['admin', 'manager', 'member']).withMessage('Invalid role'),
  ],

  login: [
    body('email').trim().isEmail().withMessage('Valid email required').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required'),
  ],

  refresh: [
    body('refreshToken').notEmpty().withMessage('Refresh token is required'),
  ],
};

module.exports = authValidation;
