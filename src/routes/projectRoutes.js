'use strict';

const router              = require('express').Router();
const ProjectController   = require('../controllers/projectController');
const { authenticate, authorize } = require('../middlewares/auth');
const validate            = require('../middlewares/validate');
const { projectValidation } = require('../validations/entityValidations');

// All project routes require authentication
router.use(authenticate);

router.get('/',    ProjectController.list);
router.post('/',   projectValidation.create, validate, ProjectController.create);
router.get('/:id', ProjectController.get);
router.put('/:id', projectValidation.update, validate, ProjectController.update);
router.delete('/:id', authorize('admin', 'manager'), ProjectController.remove);

// Members sub-resource
router.get('/:id/members',              ProjectController.getMembers);
router.post('/:id/members',  authorize('admin','manager'), projectValidation.addMember, validate, ProjectController.addMember);
router.delete('/:id/members/:userId', authorize('admin','manager'), ProjectController.removeMember);

module.exports = router;
