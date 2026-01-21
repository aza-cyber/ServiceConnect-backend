const transactionService = require('./transaction.service');

// Make payment
exports.pay = async (req, res) => {
  try {
    const result = await transactionService.pay(req.user.id, req.body);
    res.json({ message: 'Payment successful', transaction: result });
  } catch (err) {
    res.status(400).json({ message: 'Payment failed', error: err.message });
  }
};

// Get transactions for a user
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await transactionService.getByUser(req.user.id);
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
