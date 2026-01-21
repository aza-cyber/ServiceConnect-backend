const db = require('../../config/db');
const notify = require('../notifications/notification.service');


exports.pay = async (clientId, data) => {
  // Check if order exists and belongs to this client
  const [orders] = await db.query(
    `SELECT o.id, o.provider_id
     FROM orders o
     WHERE o.id = ? AND o.client_id = ? AND o.status = 'COMPLETED'`,
    [data.order_id, clientId]
  );

  if (!orders.length) {
    throw new Error('Invalid or incomplete order. Payment not allowed.');
  }

  const order = orders[0];

  // Insert transaction record
  const [result] = await db.query(
    `INSERT INTO transactions
      (order_id, client_id, provider_id, amount, method, status)
     VALUES (?, ?, ?, ?, ?, 'COMPLETED')`,
    [order.id, clientId, order.provider_id, data.amount, data.method]
  );

  const transactionId = result.insertId;

  

  // Notify provider about received payment
  await notify.create(
    order.provider_id, // recipient
    'Payment Received', // title
    `You have received ${data.amount} for order #${order.id}`
  );

  //  Notify client that payment is successful
  await notify.create(
    clientId, // recipient
    'Payment Successful', // title
    `You have successfully paid ${data.amount} to the provider for order #${order.id}`
  );

  //  Return transaction info
  return {
    id: transactionId,
    order_id: order.id,
    amount: data.amount,
    method: data.method,
    status: 'COMPLETED',
    provider_id: order.provider_id,
    client_id: clientId
  };
};


exports.getByUser = async (userId) => {
  const [rows] = await db.query(
    `SELECT *
     FROM transactions
     WHERE client_id = ? OR provider_id = ?
     ORDER BY created_at DESC`,
    [userId, userId]
  );
  return rows;
};
