'use strict';

const db = require('../config/database');

const UserModel = {
  /**
   * Find a user by their primary key.
   */
  findById: async (id) => {
    const rows = await db.query(
      'SELECT id, name, email, role, avatar_url, is_active, last_login_at, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  /**
   * Find a user by email (includes password_hash for auth).
   */
  findByEmail: async (email) => {
    const rows = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  },

  /**
   * Create a new user.
   */
  create: async ({ name, email, passwordHash, role = 'member' }) => {
    const result = await db.query(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [name, email, passwordHash, role]
    );
    return result.insertId;
  },

  /**
   * Update user fields.
   */
  update: async (id, fields) => {
    const allowed = ['name', 'avatar_url', 'is_active', 'last_login_at', 'role'];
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

    await db.query(`UPDATE users SET ${setClauses.join(', ')} WHERE id = ?`, values);
    return true;
  },

  /**
   * Update password hash.
   */
  updatePassword: async (id, passwordHash) => {
    await db.query('UPDATE users SET password_hash = ? WHERE id = ?', [passwordHash, id]);
  },

  /**
   * Paginated list of users.
   */
  findAll: async ({ limit, offset, search, role }) => {
    let where = 'WHERE 1=1';
    const params = [];

    if (search) {
      where += ' AND (name LIKE ? OR email LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }
    if (role) {
      where += ' AND role = ?';
      params.push(role);
    }

    const [totalRows] = await db.query(`SELECT COUNT(*) AS cnt FROM users ${where}`, params);
    const total = totalRows.cnt;

    const rows = await db.query(
      `SELECT id, name, email, role, avatar_url, is_active, last_login_at, created_at FROM users ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    return { rows, total };
  },

  /**
   * Delete a user by id.
   */
  deleteById: async (id) => {
    await db.query('DELETE FROM users WHERE id = ?', [id]);
  },
};

module.exports = UserModel;
