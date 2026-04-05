const { query } = require('express-validator');

const summaryQueryRules = [
  query('dateFrom').optional().isISO8601().toDate(),
  query('dateTo').optional().isISO8601().toDate(),
];

const trendsQueryRules = [
  query('granularity').optional().isIn(['month', 'week']),
  query('dateFrom').optional().isISO8601().toDate(),
  query('dateTo').optional().isISO8601().toDate(),
];

const recentQueryRules = [
  query('limit').optional().isInt({ min: 1, max: 50 }).toInt(),
];

module.exports = { summaryQueryRules, trendsQueryRules, recentQueryRules };
