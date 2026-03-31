'use strict';

const db = require('../config/database');

const ProductModel = {
  findById: async (id) => {
    const rows = await db.query(
      `SELECT pr.*, p.title AS project_title, c.name AS category_name, u.name AS created_by_name
       FROM products pr
       LEFT JOIN projects    p ON p.id = pr.project_id
       LEFT JOIN categories  c ON c.id = pr.category_id
       LEFT JOIN users       u ON u.id = pr.created_by
       WHERE pr.id = ?`,
      [id]
    );
    return rows[0] || null;
  },

  findAll: async ({ projectId, limit, offset, stage, search }) => {
    let where = 'WHERE 1=1';
    const params = [];

    if (projectId) { where += ' AND pr.project_id = ?'; params.push(projectId); }
    if (stage)     { where += ' AND pr.stage = ?';      params.push(stage); }
    if (search) {
      where += ' AND (pr.name LIKE ? OR pr.sku LIKE ? OR pr.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    const [{ cnt: total }] = await db.query(`SELECT COUNT(*) AS cnt FROM products pr ${where}`, params);

    const rows = await db.query(
      `SELECT pr.*, p.title AS project_title, c.name AS category_name, u.name AS created_by_name
       FROM products pr
       LEFT JOIN projects   p ON p.id = pr.project_id
       LEFT JOIN categories c ON c.id = pr.category_id
       LEFT JOIN users      u ON u.id = pr.created_by
       ${where}
       ORDER BY pr.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    return { rows, total };
  },

  create: async ({ projectId, name, sku, description, stage, categoryId, price, targetMarket, createdBy }) => {
    const result = await db.query(
      `INSERT INTO products (project_id, name, sku, description, stage, category_id, price, target_market, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [projectId, name, sku || null, description, stage, categoryId || null, price || null, targetMarket || null, createdBy]
    );
    return result.insertId;
  },

  update: async (id, fields) => {
    const allowed = ['name', 'sku', 'description', 'stage', 'category_id', 'price', 'target_market'];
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
    await db.query(`UPDATE products SET ${setClauses.join(', ')} WHERE id = ?`, values);
    return true;
  },

  deleteById: async (id) => {
    await db.query('DELETE FROM products WHERE id = ?', [id]);
  },
};

module.exports = ProductModel;
