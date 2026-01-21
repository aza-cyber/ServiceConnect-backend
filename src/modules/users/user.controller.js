const service = require('./user.service');

exports.getMyProfile = async (req, res) => {
  const user = await service.getById(req.user.id);
  res.json(user);
};

exports.updateMyProfile = async (req, res) => {
  const updated = await service.update(
    req.user.id,
    req.body
  );
  res.json({
    message: 'Profile updated',
    user: updated
  });
};

exports.updateUserRole = async (req, res) => {
  await service.updateRole(req.params.id, req.body.role);
  res.json({ message: 'Role updated' });
};


exports.getAllUsers = async (req, res) => {
  const users = await service.getAll();
  res.json(users);
};

exports.block = async (req, res) => {
  await service.updateStatus(req.params.id, 'BLOCKED');
  res.json({ message: 'User blocked' });
};

exports.unblock = async (req, res) => {
  await service.updateStatus(req.params.id, 'ACTIVE');
  res.json({ message: 'User unblocked' });
};

exports.searchProviders = async (req, res) => {
  try {
    const filters = {
      category: req.query.category,   // optional
      minRating: req.query.minRating, // optional
      page: req.query.page,
      limit: req.query.limit
    };

    const providers = await service.searchProviders(filters);
    res.json(providers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
