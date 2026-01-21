const orderService = require('./order.service');

// Create a new order
exports.createOrder = async (req, res) => {
  try {
    const result = await orderService.create(req.user.id, req.body);
    res.status(201).json({ message: 'Order created', order: result });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get orders by client
exports.getByClient = async (req, res) => {
  try {
    const orders = await orderService.byClient(req.user.id);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get all orders (admin)
exports.getAll = async (req, res) => {
  try {
    const orders = await orderService.getAll();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Search orders
exports.searchOrders = async (req, res) => {
  try {
    const filters = req.query;
    const orders = await orderService.search(filters, req.user);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Complete order (provider)
exports.completeOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    await orderService.completeOrder(orderId, req.user.id);
    res.json({ message: 'Order marked as completed' });
  } catch (err) {
    res.status(400).json({ message: 'Cannot complete order', error: err.message });
  }
};
