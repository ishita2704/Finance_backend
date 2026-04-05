const { body, param, query } = require('express-validator');
const FinancialRecord = require('../models/FinancialRecord');

const listQueryRules = [
  query('type').optional().isIn(FinancialRecord.TYPES),
  query('category').optional().isString().trim().notEmpty(),
  query('dateFrom').optional().isISO8601().toDate(),
  query('dateTo').optional().isISO8601().toDate(),
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
];

const createRecordRules = [
  body('amount').isFloat({ min: 0 }).withMessage('amount must be a non-negative number'),
  body('type').isIn(FinancialRecord.TYPES),
  body('category').isString().trim().notEmpty(),
  body('date').isISO8601().toDate(),
  body('notes').optional().isString().trim(),
];

const updateRecordRules = [
  param('id').isMongoId(),
  body('amount').optional().isFloat({ min: 0 }),
  body('type').optional().isIn(FinancialRecord.TYPES),
  body('category').optional().isString().trim().notEmpty(),
  body('date').optional().isISO8601().toDate(),
  body('notes').optional().isString().trim(),
];

const recordIdParam = [param('id').isMongoId()];

module.exports = {
  listQueryRules,
  createRecordRules,
  updateRecordRules,
  recordIdParam,
};
