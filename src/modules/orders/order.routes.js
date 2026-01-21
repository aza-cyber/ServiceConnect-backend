const express = require('express');
const router = express.Router();

const auth = require('../../middlewares/auth.middleware');
const role = require('../../middlewares/role.middleware');
const controller = require('./order.controller');

// All routes require authentication
router.use(authMiddleware)
// Client
router.post('/', auth, role('CLIENT'), controller.create);
router.get('/my', auth, role('CLIENT'), controller.myOrders);

// Provider
router.get('/available', auth, role('PROVIDER'), controller.available);

// Shared
router.get('/:id', auth, controller.getOne);

// Provider marks order completed
router.post(
  '/:id/complete',
  auth,
  role('PROVIDER'),
  controller.complete
);

//admin orde monitoring
router.get(
  '/',
  auth,
  role('ADMIN'),
  controller.getAll
);

// Search orders (client/provider)
router.get('/search', orderController.searchOrders);

//filtter
router.get(
  '/',
  auth,
  controller.search
);

module.exports = router;
