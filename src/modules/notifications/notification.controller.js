const service = require('./notification.service');

exports.myNotifications = async (req, res) => {
  const notifications = await service.byUser(req.user.id);
  res.json(notifications);
};

exports.read = async (req, res) => {
  await service.markRead(req.params.id, req.user.id);
  res.json({ message: 'Marked as read' });
};
