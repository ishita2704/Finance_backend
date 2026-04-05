const { body, param } = require('express-validator');
const User = require('../models/User');

const createUserRules = [
  body('email').isEmail().normalizeEmail(),
  body('password').isString().isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('fullName').optional().isString().trim(),
  body('role').isIn(User.ROLES).withMessage(`role must be one of: ${User.ROLES.join(', ')}`),
  body('isActive').optional().isBoolean(),
];

const updateUserRules = [
  param('id').isMongoId(),
  body('email').optional().isEmail().normalizeEmail(),
  body('password').optional().isString().isLength({ min: 8 }),
  body('fullName').optional().isString().trim(),
  body('role').optional().isIn(User.ROLES),
  body('isActive').optional().isBoolean(),
];

const userIdParam = [param('id').isMongoId()];

module.exports = { createUserRules, updateUserRules, userIdParam };
