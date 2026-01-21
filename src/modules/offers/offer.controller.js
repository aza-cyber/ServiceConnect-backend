const offerService = require('./offer.service');

// Provider creates an offer
exports.createOffer = async (req, res) => {
  try {
    const { order_id, price, details, estimated_time } = req.body;
    const result = await offerService.create(order_id, req.user.id, {
      price,
      details,
      estimated_time
    });
    res.status(201).json({ message: 'Offer created', offer: result });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get offers for an order
exports.getOffersByOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const offers = await offerService.byOrder(orderId);
    res.json(offers);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Client accepts an offer
exports.acceptOffer = async (req, res) => {
  try {
    const { offerId } = req.params;
    await offerService.accept(offerId);
    res.json({ message: 'Offer accepted successfully' });
  } catch (err) {
    res.status(400).json({ message: 'Cannot accept offer', error: err.message });
  }
};
