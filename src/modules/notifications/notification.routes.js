const express = require('express');
const router = express.Router();

const auth = require('../../middlewares/auth.middleware');
const controller = require('./notification.controller');

router.get('/', auth, controller.myNotifications);
router.post('/:id/read', auth, controller.read);

module.exports = router;
