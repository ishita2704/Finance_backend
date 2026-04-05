const { Router } = require('express');
const { requireAuth } = require('../middleware/auth');
const { allowRoles } = require('../middleware/rbac');
const { validate } = require('../middleware/validate');
const {
  createUserRules,
  updateUserRules,
  userIdParam,
} = require('../validators/user.validators');
const usersController = require('../controllers/users.controller');

const router = Router();

router.use(requireAuth, allowRoles('admin'));

router.get('/', usersController.list);
router.get('/:id', userIdParam, validate, usersController.getById);
router.post('/', createUserRules, validate, usersController.create);
router.patch('/:id', updateUserRules, validate, usersController.update);
router.delete('/:id', userIdParam, validate, usersController.deactivate);

module.exports = router;
