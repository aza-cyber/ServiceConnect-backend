const express = require('express');
const orderRoutes = require('./modules/orders/order.routes');
const categoryRoutes = require('./modules/categories/category.routes');
const offerRoutes = require('./modules/offers/offer.routes');
const ratingRoutes = require('./modules/ratings/rating.routes');
const notificationRoutes = require('./modules/notifications/notification.routes');
const transactionRoutes = require ('./modules/transactions/transaction.routes');

const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'ServiceConnect API running' });
});


app.use('/api/orders', orderRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/auth', require('./modules/auth/auth.routes'));
app.use("/api/users", require("./modules/users/user.routes"));
app.use('/api/offers', offerRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/transactions',transactionRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'ServiceConnect API running' });
});

module.exports = app;
