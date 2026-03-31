'use strict';

const router = require('express').Router();

router.use('/auth',      require('./authRoutes'));
router.use('/dashboard', require('./dashboardRoutes'));
router.use('/projects',  require('./projectRoutes'));
// Tasks also accessible directly (without project context)
router.use('/projects/:projectId/tasks', require('./taskRoutes'));
router.use('/tasks',     require('./taskRoutes'));
router.use('/products',  require('./productRoutes'));
router.use('/users',     require('./userRoutes'));

module.exports = router;
