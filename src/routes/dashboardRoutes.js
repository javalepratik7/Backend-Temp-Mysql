'use strict';

const router              = require('express').Router();
const DashboardController = require('../controllers/dashboardController');
const { authenticate, authorize } = require('../middlewares/auth');

router.use(authenticate);

router.get('/summary',         DashboardController.getSummary);
router.get('/charts',          DashboardController.getCharts);
router.get('/recent-activity', DashboardController.getRecentActivity);
router.get('/timeline',        DashboardController.getTimeline);

module.exports = router;
