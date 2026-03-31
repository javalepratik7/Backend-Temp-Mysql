'use strict';

const db = require('../config/database');

const ActivityLogModel = {
  log: async ({ userId, entityType, entityId, action, meta, ipAddress }) => {
    await db.query(
      'INSERT INTO activity_logs (user_id, entity_type, entity_id, action, meta, ip_address) VALUES (?, ?, ?, ?, ?, ?)',
      [userId || null, entityType, entityId, action, meta ? JSON.stringify(meta) : null, ipAddress || null]
    );
  },

  findForEntity: async (entityType, entityId, limit = 50) => {
    return db.query(
      `SELECT al.*, u.name AS user_name
       FROM activity_logs al
       LEFT JOIN users u ON u.id = al.user_id
       WHERE al.entity_type = ? AND al.entity_id = ?
       ORDER BY al.created_at DESC
       LIMIT ?`,
      [entityType, entityId, limit]
    );
  },

  findRecent: async (limit = 100) => {
    return db.query(
      `SELECT al.*, u.name AS user_name
       FROM activity_logs al
       LEFT JOIN users u ON u.id = al.user_id
       ORDER BY al.created_at DESC
       LIMIT ?`,
      [limit]
    );
  },
};

module.exports = ActivityLogModel;
