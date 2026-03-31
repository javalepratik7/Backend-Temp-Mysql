'use strict';

const logger = require('../utils/logger');
const { sendError } = require('../utils/response');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  logger.error(err);

  // Validation errors from express-validator  (thrown manually)
  if (err.type === 'validation') {
    return sendError(res, 'Validation failed', 422, err.errors);
  }

  // MySQL duplicate-entry
  if (err.code === 'ER_DUP_ENTRY') {
    return sendError(res, 'A record with that value already exists', 409);
  }

  // MySQL foreign-key violation
  if (err.code === 'ER_ROW_IS_REFERENCED_2' || err.code === 'ER_NO_REFERENCED_ROW_2') {
    return sendError(res, 'Referenced record does not exist', 400);
  }

  const statusCode = err.statusCode || 500;
  const message    = err.expose ? err.message : 'Internal Server Error';

  return sendError(res, message, statusCode);
};

module.exports = errorHandler;
