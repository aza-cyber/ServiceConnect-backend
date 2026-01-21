const service = require('./rating.service');

exports.create = async (req, res) => {
  const rating = await service.create(req.user.id, req.body);
  res.status(201).json({
    message: 'Rating submitted',
    rating
  });
};

exports.byProvider = async (req, res) => {
  const ratings = await service.byProvider(req.params.id);
  res.json(ratings);
};
