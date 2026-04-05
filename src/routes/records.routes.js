const { Router } = require('express');
const { requireAuth } = require('../middleware/auth');
const { allowRoles } = require('../middleware/rbac');
const { validate } = require('../middleware/validate');
const {
  listQueryRules,
  createRecordRules,
  updateRecordRules,
  recordIdParam,
} = require('../validators/record.validators');
const recordsController = require('../controllers/records.controller');

const router = Router();

router.use(requireAuth);

router.get(
  '/',
  allowRoles('analyst', 'admin'),
  listQueryRules,
  validate,
  recordsController.list
);
router.get(
  '/:id',
  allowRoles('analyst', 'admin'),
  recordIdParam,
  validate,
  recordsController.getById
);
router.post(
  '/',
  allowRoles('admin'),
  createRecordRules,
  validate,
  recordsController.create
);
router.patch(
  '/:id',
  allowRoles('admin'),
  updateRecordRules,
  validate,
  recordsController.update
);
router.delete(
  '/:id',
  allowRoles('admin'),
  recordIdParam,
  validate,
  recordsController.remove
);

module.exports = router;
