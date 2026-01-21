const service = require('./category.service');

exports.getAll = async (req, res) => {
  const categories = await service.getAll();
  res.json(categories);
};

exports.create = async (req, res) => {
  const category = await service.create(req.body);
  res.status(201).json({
    message: 'Category created',
    category
  });
};

exports.update = async (req, res) => {
  await service.update(req.params.id, req.body);
  res.json({ message: 'Category updated' });
};

exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Category deleted' });
};
