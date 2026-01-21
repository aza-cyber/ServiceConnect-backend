const express = require('express');
const router = express.Router();

const auth = require('../../middlewares/auth.middleware');
const role = require('../../middlewares/role.middleware');
const controller = require('./rating.controller');

// Client rates provider
router.post('/', auth, role('CLIENT'), controller.create);

// Public provider ratings
router.get('/provider/:id', controller.byProvider);

module.exports = router;
