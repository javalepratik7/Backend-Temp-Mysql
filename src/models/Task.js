'use strict';

const db = require('../config/database');

const TaskModel = {
  findById: async (id) => {
    const rows = await db.query(
      `SELECT t.*, u.name AS assigned_to_name, c.name AS creator_name
       FROM tasks t
       LEFT JOIN users u ON u.id = t.assigned_to
       LEFT JOIN users c ON c.id = t.created_by
       WHERE t.id = ?`,
      [id]
    );
    return rows[0] || null;
  },

  findAll: async ({ projectId, limit, offset, status, assignedTo, search }) => {
    let where = 'WHERE t.project_id = ?';
    const params = [projectId];

    if (status)     { where += ' AND t.status = ?';      params.push(status); }
    if (assignedTo) { where += ' AND t.assigned_to = ?'; params.push(assignedTo); }
    if (search) {
      where += ' AND (t.title LIKE ? OR t.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    const [{ cnt: total }] = await db.query(`SELECT COUNT(*) AS cnt FROM tasks t ${where}`, params);

    const rows = await db.query(
      `SELECT t.*, u.name AS assigned_to_name
       FROM tasks t
       LEFT JOIN users u ON u.id = t.assigned_to
       ${where}
       ORDER BY t.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    return { rows, total };
  },

  create: async ({ projectId, milestoneId, title, description, status, priority, assignedTo, createdBy, dueDate, estimatedHours }) => {
    const result = await db.query(
      `INSERT INTO tasks (project_id, milestone_id, title, description, status, priority, assigned_to, created_by, due_date, estimated_hours)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [projectId, milestoneId || null, title, description, status, priority, assignedTo || null, createdBy, dueDate || null, estimatedHours || null]
    );
    return result.insertId;
  },

  update: async (id, fields) => {
    const allowed = ['title', 'description', 'status', 'priority', 'assigned_to', 'due_date', 'estimated_hours', 'actual_hours', 'milestone_id'];
    const setClauses = [];
    const values = [];

    for (const [key, val] of Object.entries(fields)) {
      if (allowed.includes(key)) {
        setClauses.push(`${key} = ?`);
        values.push(val);
      }
    }
    if (!setClauses.length) return false;
    values.push(id);
    await db.query(`UPDATE tasks SET ${setClauses.join(', ')} WHERE id = ?`, values);
    return true;
  },

  deleteById: async (id) => {
    await db.query('DELETE FROM tasks WHERE id = ?', [id]);
  },
};

module.exports = TaskModel;
