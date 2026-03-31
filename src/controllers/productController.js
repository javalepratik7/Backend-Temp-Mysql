'use strict';

const ProductModel     = require('../models/Product');
const ActivityLogModel = require('../models/ActivityLog');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const { parsePagination } = require('../utils/pagination');

const ProductController = {
  list: async (req, res, next) => {
    try {
      const { page, limit, offset } = parsePagination(req.query);
      const { stage, search, projectId } = req.query;

      const { rows, total } = await ProductModel.findAll({ projectId, limit, offset, stage, search });
      return sendPaginated(res, rows, total, page, limit, 'Products fetched');
    } catch (err) {
      next(err);
    }
  },

  get: async (req, res, next) => {
    try {
      const product = await ProductModel.findById(req.params.id);
      if (!product) return sendError(res, 'Product not found', 404);
      return sendSuccess(res, { product }, 'Product details');
    } catch (err) {
      next(err);
    }
  },

  create: async (req, res, next) => {
    try {
      const { projectId, name, sku, description, stage, categoryId, price, targetMarket } = req.body;

      const id = await ProductModel.create({
        projectId, name, sku, description,
        stage: stage || 'ideation',
        categoryId, price, targetMarket,
        createdBy: req.user.id,
      });

      await ActivityLogModel.log({
        userId: req.user.id, entityType: 'product', entityId: id,
        action: 'created', ipAddress: req.ip,
      });

      const product = await ProductModel.findById(id);
      return sendSuccess(res, { product }, 'Product created', 201);
    } catch (err) {
      next(err);
    }
  },

  update: async (req, res, next) => {
    try {
      const product = await ProductModel.findById(req.params.id);
      if (!product) return sendError(res, 'Product not found', 404);

      const { name, sku, description, stage, category_id, price, target_market } = req.body;
      await ProductModel.update(req.params.id, { name, sku, description, stage, category_id, price, target_market });

      await ActivityLogModel.log({
        userId: req.user.id, entityType: 'product', entityId: req.params.id,
        action: 'updated', ipAddress: req.ip,
      });

      const updated = await ProductModel.findById(req.params.id);
      return sendSuccess(res, { product: updated }, 'Product updated');
    } catch (err) {
      next(err);
    }
  },

  remove: async (req, res, next) => {
    try {
      const product = await ProductModel.findById(req.params.id);
      if (!product) return sendError(res, 'Product not found', 404);

      await ProductModel.deleteById(req.params.id);

      await ActivityLogModel.log({
        userId: req.user.id, entityType: 'product', entityId: req.params.id,
        action: 'deleted', ipAddress: req.ip,
      });

      return sendSuccess(res, null, 'Product deleted');
    } catch (err) {
      next(err);
    }
  },
};

module.exports = ProductController;
