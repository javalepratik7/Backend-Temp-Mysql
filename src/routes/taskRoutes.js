'use strict';

const router         = require('express').Router({ mergeParams: true });
const TaskController = require('../controllers/taskController');
const { authenticate } = require('../middlewares/auth');
const validate       = require('../middlewares/validate');
const { taskValidation } = require('../validations/entityValidations');

router.use(authenticate);

// Mounted at /api/v1/projects/:projectId/tasks  AND  /api/v1/tasks
router.get('/',    TaskController.list);
router.post('/',   taskValidation.create, validate, TaskController.create);
router.get('/:id', TaskController.get);
router.put('/:id', taskValidation.update, validate, TaskController.update);
router.delete('/:id', TaskController.remove);

module.exports = router;
