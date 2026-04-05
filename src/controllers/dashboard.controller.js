const dashboardService = require('../services/dashboard.service');
const asyncHandler = require('../utils/asyncHandler');

const summary = asyncHandler(async (req, res) => {
  const data = await dashboardService.summary(req.query);
  res.json(data);
});

const recent = asyncHandler(async (req, res) => {
  const items = await dashboardService.recent(req.query.limit);
  res.json({ data: items });
});

const trends = asyncHandler(async (req, res) => {
  const data = await dashboardService.trends(req.query.granularity || 'month', req.query);
  res.json(data);
});

module.exports = { summary, recent, trends };
