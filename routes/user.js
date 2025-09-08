// routes/user.js
const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth'); // Import the auth middleware
const userController = require('../controllers/userController'); // Create this file next

// @route   GET /api/users/me
// @desc    Get current user's profile
// @access  Private
router.get('/me', auth, userController.getMe);

// @route   PUT /api/users/:id
// @desc    Update user profile
// @access  Private
router.put('/:id', auth, userController.updateUser);

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private
router.delete('/:id', auth, userController.deleteUser);

module.exports = router;