const db = require('../../config/db');

exports.getAll = async () => {
  const [rows] = await db.query(
    'SELECT * FROM categories WHERE status = "ACTIVE"'
  );
  return rows;
};

exports.create = async (data) => {
  const [result] = await db.query(
    'INSERT INTO categories (name, description) VALUES (?, ?)',
    [data.name, data.description]
  );
  return { id: result.insertId, ...data };
};

exports.update = async (id, data) => {
  await db.query(
    'UPDATE categories SET name = ?, description = ? WHERE id = ?',
    [data.name, data.description, id]
  );
};

exports.remove = async (id) => {
  await db.query(
    'DELETE FROM categories WHERE id = ?',
    [id]
  );
};
