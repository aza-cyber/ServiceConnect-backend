const db = require('../../config/db');

exports.create = async (userId, title, message) => {
  await db.query(
    `INSERT INTO notifications (user_id, title, message)
     VALUES (?, ?, ?)`,
    [userId, title, message]
  );
};

exports.byUser = async (userId) => {
  const [rows] = await db.query(
    `SELECT * FROM notifications
     WHERE user_id = ?
     ORDER BY created_at DESC`,
    [userId]
  );
  return rows;
};

exports.markRead = async (id, userId) => {
  await db.query(
    `UPDATE notifications
     SET is_read = TRUE
     WHERE id = ? AND user_id = ?`,
    [id, userId]
  );
};
