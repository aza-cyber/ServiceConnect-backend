const express = require('express');
const router = express.Router();
const offerController = require('./offer.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

router.use(authMiddleware);

// Create offer (provider)
router.post('/', offerController.createOffer);

// Get offers for a specific order
router.get('/order/:orderId', offerController.getOffersByOrder);

// Accept offer (client)
router.patch('/:offerId/accept', offerController.acceptOffer);

module.exports = router;
