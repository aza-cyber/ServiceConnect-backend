const db = require('../../config/db');

exports.getById = async (id) => {
  const [rows] = await db.query(
    'SELECT id, name, email, role FROM users WHERE id = ?',
    [id]
  );
  return rows[0];
};

exports.update = async (id, data) => {
  await db.query(
    'UPDATE users SET name = ?, email = ? WHERE id = ?',
    [data.name, data.email, id]
  );
  return exports.getById(id);
};

exports.updateRole = async (id, role) => {
  await db.query(
    'UPDATE users SET role = ? WHERE id = ?',
    [role, id]
  );
};

exports.getAll = async () => {
  const [rows] = await db.query(
    'SELECT id, name, email, role, status FROM users'
  );
  return rows;
};

exports.updateStatus = async (id, status) => {
  await db.query(
    'UPDATE users SET status = ? WHERE id = ?',
    [status, id]
  );
};

exports.searchProviders = async ({ category, minRating, page = 1, limit = 10 }) => {
  let sql = `
    SELECT u.id, u.name, u.email, u.role,
           AVG(r.rating) AS avg_rating
    FROM users u
    LEFT JOIN ratings r ON u.id = r.provider_id
    WHERE u.role = 'PROVIDER'
  `;

  const params = [];

  // Optional: filter by category if you have provider-category mapping
  if (category) {
    sql += `
      AND EXISTS (
        SELECT 1 FROM orders o
        WHERE o.provider_id = u.id
        AND o.category_id = ?
      )
    `;
    params.push(category);
  }

  sql += ' GROUP BY u.id';

  // Optional: filter by minimum rating
  if (minRating) {
    sql += ' HAVING avg_rating >= ?';
    params.push(minRating);
  }

  // Pagination
  const offset = (page - 1) * limit;
  sql += ' LIMIT ? OFFSET ?';
  params.push(Number(limit), Number(offset));

  const [rows] = await db.query(sql, params);
  return rows;
};