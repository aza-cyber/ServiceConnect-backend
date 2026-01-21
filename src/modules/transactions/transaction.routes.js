const express = require('express');
const router = express.Router();
const transactionController = require('./transaction.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

router.use(authMiddleware);

// Make payment
router.post('/pay', transactionController.pay);

// Get all transactions for user
router.get('/', transactionController.getTransactions);

module.exports = router;
