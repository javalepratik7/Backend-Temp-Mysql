'use strict';

const router         = require('express').Router();
const UserController = require('../controllers/userController');
const { authenticate, authorize } = require('../middlewares/auth');
const validate       = require('../middlewares/validate');
const { userValidation } = require('../validations/entityValidations');

router.use(authenticate);

router.get('/',               authorize('admin', 'manager'), UserController.list);
router.get('/:id',            UserController.get);
router.put('/:id',            userValidation.updateProfile, validate, UserController.updateProfile);
router.put('/:id/password',   userValidation.changePassword, validate, UserController.changePassword);
router.patch('/:id/role',     authorize('admin'), userValidation.setRole, validate, UserController.setRole);
router.patch('/:id/deactivate', authorize('admin'), UserController.deactivate);
router.delete('/:id',         authorize('admin'), UserController.delete);

module.exports = router;
