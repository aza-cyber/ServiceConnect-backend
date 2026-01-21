const db = require('../../config/db');

// Check order status
const [order] = await db.query(
  'SELECT status FROM orders WHERE id = ?',
  [data.order_id]
);

if (order[0].status !== 'COMPLETED') {
  throw new Error('Order must be completed before rating');
}


exports.create = async (clientId, data) => {
  const [result] = await db.query(
    `INSERT INTO ratings
     (order_id, client_id, provider_id, rating, comment)
     VALUES (?, ?, ?, ?, ?)`,
    [
      data.order_id,
      clientId,
      data.provider_id,
      data.rating,
      data.comment
    ]
  );

  return { id: result.insertId };
};


exports.byProvider = async (providerId) => {
  const [rows] = await db.query(
    `SELECT rating, review, created_at
     FROM ratings
     WHERE provider_id = ?`,
    [providerId]
  );
  return rows;
};


