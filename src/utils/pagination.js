'use strict';

/**
 * Parse pagination query params with sane defaults and caps.
 * @param {object} query - req.query
 * @param {number} defaultLimit
 * @param {number} maxLimit
 */
const parsePagination = (query, defaultLimit = 20, maxLimit = 100) => {
  let page  = parseInt(query.page,  10) || 1;
  let limit = parseInt(query.limit, 10) || defaultLimit;

  if (page  < 1) page  = 1;
  if (limit < 1) limit = 1;
  if (limit > maxLimit) limit = maxLimit;

  const offset = (page - 1) * limit;
  return { page, limit, offset };
};

module.exports = { parsePagination };
