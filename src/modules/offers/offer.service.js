const db = require('../../config/db');
const notify = require('../notifications/notification.service');

exports.create = async (orderId, providerId, data) => {
  // Create the offer
  const [result] = await db.query(
    `INSERT INTO offers 
      (order_id, provider_id, price, details, estimated_time)
     VALUES (?, ?, ?, ?, ?)`,
    [orderId, providerId, data.price, data.details, data.estimated_time]
  );

  // Notify the client
  const [orders] = await db.query(
    `SELECT client_id FROM orders WHERE id = ?`,
    [orderId]
  );
  if (orders.length) {
    const clientId = orders[0].client_id;
    await notify.create(
      clientId,
      'New Offer Received',
      `A provider has sent an offer for your order #${orderId}`
    );
  }

  return { id: result.insertId };
};

exports.accept = async (offerId) => {
  // Accept the selected offer
  await db.query(
    `UPDATE offers SET status='ACCEPTED' WHERE id=?`,
    [offerId]
  );

  // Reject other offers for the same order
  await db.query(
    `UPDATE offers SET status='REJECTED'
     WHERE id!=? AND order_id = (SELECT order_id FROM offers WHERE id=?)`,
    [offerId, offerId]
  );

  // Update order status
  await db.query(
    `UPDATE orders SET status='ASSIGNED'
     WHERE id = (SELECT order_id FROM offers WHERE id=?)`,
    [offerId]
  );

  // Notify provider
  const [acceptedOffer] = await db.query(
    `SELECT provider_id, order_id FROM offers WHERE id = ?`,
    [offerId]
  );
  const providerId = acceptedOffer[0].provider_id;
  const orderId = acceptedOffer[0].order_id;

  await notify.create(
    providerId,
    'Offer Accepted',
    `Your offer has been accepted for order #${orderId}`
  );
};
const db = require('../../config/db');
const notify = require('../notifications/notification.service');

exports.create = async (orderId, providerId, data) => {
  // 1️⃣ Insert new offer
  const [result] = await db.query(
    `INSERT INTO offers 
      (order_id, provider_id, price, details, estimated_time)
     VALUES (?, ?, ?, ?, ?)`,
    [orderId, providerId, data.price, data.details, data.estimated_time]
  );

  // 2️⃣ Notify client
  const [orders] = await db.query(
    `SELECT client_id FROM orders WHERE id = ?`,
    [orderId]
  );

  if (orders.length) {
    const clientId = orders[0].client_id;
    await notify.create(
      clientId,
      'New Offer Received',
      `A provider has sent an offer for your order #${orderId}`
    );
  }

  return { id: result.insertId };
};

exports.byOrder = async (orderId) => {
  const [rows] = await db.query(
    `SELECT offers.*, users.name 
     FROM offers
     JOIN users ON users.id = offers.provider_id
     WHERE order_id = ?`,
    [orderId]
  );
  return rows;
};

exports.accept = async (offerId) => {
  // 1️⃣ Accept the selected offer
  await db.query(`UPDATE offers SET status='ACCEPTED' WHERE id=?`, [offerId]);

  // 2️⃣ Reject all other offers
  await db.query(
    `UPDATE offers SET status='REJECTED'
     WHERE id!=? AND order_id = (
       SELECT order_id FROM offers WHERE id=?
     )`,
    [offerId, offerId]
  );

  // 3️⃣ Update order status
  await db.query(
    `UPDATE orders SET status='ASSIGNED'
     WHERE id = (SELECT order_id FROM offers WHERE id=?)`,
    [offerId]
  );

  // 4️⃣ Notify provider
  const [acceptedOffer] = await db.query(
    `SELECT provider_id, order_id FROM offers WHERE id=?`,
    [offerId]
  );

  const providerId = acceptedOffer[0].provider_id;
  const orderId = acceptedOffer[0].order_id;

  await notify.create(
    providerId,
    'Offer Accepted',
    `Your offer has been accepted for order #${orderId}`
  );
};
