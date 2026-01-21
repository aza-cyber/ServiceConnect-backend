const express = require('express');
const router = express.Router();

const auth = require('../../middlewares/auth.middleware');
const role = require('../../middlewares/role.middleware');
const controller = require('./user.controller');

// Logged-in user profile
router.get('/me', auth, controller.getMyProfile);

// Update own profile
router.put('/me', auth, controller.updateMyProfile);

// Admin: update user role


router.put(
  '/:id/role',
  auth,
  role('ADMIN'),
  controller.updateUserRole
);

router.get('/', auth, role('ADMIN'), controller.getAllUsers);
router.patch('/:id/block', auth, role('ADMIN'), controller.block);
router.patch('/:id/unblock', auth, role('ADMIN'), controller.unblock);

router.get('/providers', auth, controller.searchProviders);

module.exports = router;
