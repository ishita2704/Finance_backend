const { Router } = require('express');
const { requireAuth } = require('../middleware/auth');
const { allowRoles } = require('../middleware/rbac');
const { validate } = require('../middleware/validate');
const {
  summaryQueryRules,
  trendsQueryRules,
  recentQueryRules,
} = require('../validators/dashboard.validators');
const dashboardController = require('../controllers/dashboard.controller');

const router = Router();

router.use(requireAuth, allowRoles('viewer', 'analyst', 'admin'));

router.get('/summary', summaryQueryRules, validate, dashboardController.summary);
router.get('/recent', recentQueryRules, validate, dashboardController.recent);
router.get('/trends', trendsQueryRules, validate, dashboardController.trends);

module.exports = router;
