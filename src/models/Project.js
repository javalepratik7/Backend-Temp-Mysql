'use strict';

const db = require('../config/database');

const ProjectModel = {
  findById: async (id) => {
    const rows = await db.query(
      `SELECT p.*, u.name AS owner_name, c.name AS category_name
       FROM projects p
       LEFT JOIN users      u ON u.id = p.owner_id
       LEFT JOIN categories c ON c.id = p.category_id
       WHERE p.id = ?`,
      [id]
    );
    return rows[0] || null;
  },

  findAll: async ({ limit, offset, status, priority, ownerId, search }) => {
    let where = 'WHERE 1=1';
    const params = [];

    if (status)  { where += ' AND p.status = ?';   params.push(status); }
    if (priority){ where += ' AND p.priority = ?';  params.push(priority); }
    if (ownerId) { where += ' AND p.owner_id = ?';  params.push(ownerId); }
    if (search)  {
      where += ' AND (p.title LIKE ? OR p.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    const [{ cnt: total }] = await db.query(`SELECT COUNT(*) AS cnt FROM projects p ${where}`, params);

    const rows = await db.query(
      `SELECT p.*, u.name AS owner_name, c.name AS category_name
       FROM projects p
       LEFT JOIN users      u ON u.id = p.owner_id
       LEFT JOIN categories c ON c.id = p.category_id
       ${where}
       ORDER BY p.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    return { rows, total };
  },

  create: async ({ title, description, status, priority, categoryId, ownerId, startDate, endDate, budget }) => {
    const result = await db.query(
      `INSERT INTO projects (title, description, status, priority, category_id, owner_id, start_date, end_date, budget)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description, status, priority, categoryId || null, ownerId, startDate || null, endDate || null, budget || null]
    );
    return result.insertId;
  },

  update: async (id, fields) => {
    const allowed = ['title', 'description', 'status', 'priority', 'category_id', 'start_date', 'end_date', 'budget'];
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
    await db.query(`UPDATE projects SET ${setClauses.join(', ')} WHERE id = ?`, values);
    return true;
  },

  deleteById: async (id) => {
    await db.query('DELETE FROM projects WHERE id = ?', [id]);
  },

  addMember: async (projectId, userId, role = 'contributor') => {
    await db.query(
      'INSERT IGNORE INTO project_members (project_id, user_id, role) VALUES (?, ?, ?)',
      [projectId, userId, role]
    );
  },

  removeMember: async (projectId, userId) => {
    await db.query(
      'DELETE FROM project_members WHERE project_id = ? AND user_id = ?',
      [projectId, userId]
    );
  },

  getMembers: async (projectId) => {
    return db.query(
      `SELECT u.id, u.name, u.email, u.avatar_url, pm.role, pm.joined_at
       FROM project_members pm
       JOIN users u ON u.id = pm.user_id
       WHERE pm.project_id = ?`,
      [projectId]
    );
  },

  isMember: async (projectId, userId) => {
    const rows = await db.query(
      'SELECT 1 AS found FROM project_members WHERE project_id = ? AND user_id = ? LIMIT 1',
      [projectId, userId]
    );
    return rows.length > 0;
  },
};

module.exports = ProjectModel;
