const db = require('../../config/db');
const notify = require('../notifications/notification.service');

/**
 * Create a new order by a client
 */
exports.create = async (clientId, data) => {
  const [result] = await db.query(
    `INSERT INTO orders 
      (client_id, category_id, title, description)
     VALUES (?, ?, ?, ?)`,
    [clientId, data.category_id, data.title, data.description]
  );

  return { id: result.insertId, ...data };
};

/**
 * Get all orders created by a client
 */
exports.byClient = async (clientId) => {
  const [rows] = await db.query(
    'SELECT * FROM orders WHERE client_id = ?',
    [clientId]
  );
  return rows;
};

/**
 * Get all orders that are open (available for providers)
 */
exports.available = async () => {
  const [rows] = await db.query(
    'SELECT * FROM orders WHERE status = "OPEN"'
  );
  return rows;
};

/**
 * Get order by ID
 */
exports.getById = async (id) => {
  const [rows] = await db.query(
    'SELECT * FROM orders WHERE id = ?',
    [id]
  );
  return rows[0];
};

/**
 * Mark an order as completed by a provider
 */
exports.completeOrder = async (orderId, providerId) => {
  // Check order is assigned to this provider
  const [rows] = await db.query(
    `SELECT o.id, o.client_id
     FROM orders o
     JOIN offers f ON f.order_id = o.id
     WHERE o.id = ?
       AND o.status = 'ASSIGNED'
       AND f.provider_id = ?
       AND f.status = 'ACCEPTED'`,
    [orderId, providerId]
  );

  if (!rows.length) {
    throw new Error('Order not assignable to this provider');
  }

  const clientId = rows[0].client_id;

  // Update order status
  await db.query(
    `UPDATE orders SET status = 'COMPLETED' WHERE id = ?`,
    [orderId]
  );

   // Get client ID
  const [orders] = await db.query(
    `SELECT client_id FROM orders WHERE id=?`,
    [orderId]
  );

  if (orders.length) {
    const clientId = orders[0].client_id;
  // Notify client
  await notify.create(
    clientId,
    'Order Completed',
    `Your order #${orderId} has been completed successfully`
  );
}
};

/**
 * Get all orders (admin only)
 */
exports.getAll = async () => {
  const [rows] = await db.query('SELECT * FROM orders');
  return rows;
};

/**
 * Search/filter orders
 */
exports.search = async (filters, user) => {
  let sql = `
    SELECT o.*
    FROM orders o
    WHERE 1=1
  `;
  const params = [];

  // Status filter
  if (filters.status) {
    sql += ' AND o.status = ?';
    params.push(filters.status);
  }

  // Category filter
  if (filters.category) {
    sql += ' AND o.category_id = ?';
    params.push(filters.category);
  }

  // Date range
  if (filters.from) {
    sql += ' AND o.created_at >= ?';
    params.push(filters.from);
  }

  if (filters.to) {
    sql += ' AND o.created_at <= ?';
    params.push(filters.to);
  }

  // Role-based visibility
  if (user.role === 'CLIENT') {
    sql += ' AND o.client_id = ?';
    params.push(user.id);
  } else if (user.role === 'PROVIDER') {
    sql += ' AND o.status = "OPEN"';
  }

  // Pagination
  const page = Number(filters.page || 1);
  const limit = Number(filters.limit || 10);
  const offset = (page - 1) * limit;
  sql += ' LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const [rows] = await db.query(sql, params);
  return rows;
};
