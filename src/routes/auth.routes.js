const { Router } = require('express');
const { loginRules } = require('../validators/auth.validators');
const { validate } = require('../middleware/validate');
const { authLimiter } = require('../middleware/rateLimit');
const { requireAuth } = require('../middleware/auth');
const authController = require('../controllers/auth.controller');
const meController = require('../controllers/me.controller');

const router = Router();

router.post('/login', authLimiter, loginRules, validate, authController.login);
router.get('/me', requireAuth, meController.me);

module.exports = router;
