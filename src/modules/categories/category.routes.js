const express = require('express');
const router = express.Router();

const auth = require('../../middlewares/auth.middleware');
const role = require('../../middlewares/role.middleware');
const controller = require('./category.controller');

// Public
router.get('/', controller.getAll);

// Admin only
router.post('/', auth, role('ADMIN'), controller.create);
router.put('/:id', auth, role('ADMIN'), controller.update);
router.delete('/:id', auth, role('ADMIN'), controller.remove);

module.exports = router;
