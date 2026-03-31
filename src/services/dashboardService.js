'use strict';

const db = require('../config/database');

/**
 * Aggregated dashboard statistics for the summary panel.
 */
const DashboardService = {
  getSummary: async () => {
    const [
      [{ totalProjects }],
      [{ activeProjects }],
      [{ totalProducts }],
      [{ totalTasks }],
      [{ openTasks }],
      [{ totalUsers }],
    ] = await Promise.all([
      db.query('SELECT COUNT(*) AS totalProjects  FROM projects'),
      db.query("SELECT COUNT(*) AS activeProjects FROM projects WHERE status = 'active'"),
      db.query('SELECT COUNT(*) AS totalProducts  FROM products'),
      db.query('SELECT COUNT(*) AS totalTasks     FROM tasks'),
      db.query("SELECT COUNT(*) AS openTasks      FROM tasks WHERE status NOT IN ('done','cancelled')"),
      db.query("SELECT COUNT(*) AS totalUsers     FROM users WHERE is_active = 1"),
    ]);

    return { totalProjects, activeProjects, totalProducts, totalTasks, openTasks, totalUsers };
  },

  getProjectStatusBreakdown: async () => {
    return db.query(
      'SELECT status, COUNT(*) AS count FROM projects GROUP BY status'
    );
  },

  getTaskStatusBreakdown: async () => {
    return db.query(
      'SELECT status, COUNT(*) AS count FROM tasks GROUP BY status'
    );
  },

  getProductStageBreakdown: async () => {
    return db.query(
      'SELECT stage, COUNT(*) AS count FROM products GROUP BY stage'
    );
  },

  getRecentActivity: async (limit = 20) => {
    return db.query(
      `SELECT al.*, u.name AS user_name
       FROM activity_logs al
       LEFT JOIN users u ON u.id = al.user_id
       ORDER BY al.created_at DESC
       LIMIT ?`,
      [limit]
    );
  },

  getProjectsTimeline: async () => {
    return db.query(
      `SELECT id, title, status, priority, start_date, end_date
       FROM projects
       WHERE start_date IS NOT NULL
       ORDER BY start_date ASC`
    );
  },
};

module.exports = DashboardService;
