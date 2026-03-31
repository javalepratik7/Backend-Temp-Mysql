'use strict';

const DashboardService = require('../services/dashboardService');
const { sendSuccess }  = require('../utils/response');

const DashboardController = {
  getSummary: async (req, res, next) => {
    try {
      const data = await DashboardService.getSummary();
      return sendSuccess(res, data, 'Dashboard summary');
    } catch (err) {
      next(err);
    }
  },

  getCharts: async (req, res, next) => {
    try {
      const [projectStatus, taskStatus, productStage] = await Promise.all([
        DashboardService.getProjectStatusBreakdown(),
        DashboardService.getTaskStatusBreakdown(),
        DashboardService.getProductStageBreakdown(),
      ]);
      return sendSuccess(res, { projectStatus, taskStatus, productStage }, 'Chart data');
    } catch (err) {
      next(err);
    }
  },

  getRecentActivity: async (req, res, next) => {
    try {
      const limit = Math.min(parseInt(req.query.limit, 10) || 20, 100);
      const data  = await DashboardService.getRecentActivity(limit);
      return sendSuccess(res, data, 'Recent activity');
    } catch (err) {
      next(err);
    }
  },

  getTimeline: async (req, res, next) => {
    try {
      const data = await DashboardService.getProjectsTimeline();
      return sendSuccess(res, data, 'Projects timeline');
    } catch (err) {
      next(err);
    }
  },
};

module.exports = DashboardController;
