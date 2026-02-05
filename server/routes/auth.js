/**
 * Authentication Routes
 * /api/auth/*
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { auth, adminOnly } = require('../middleware/auth');
const { validateRegister, validateLogin, validateChangePassword, validateUpdateProfile } = require('../middleware/validation');

/**
 * Public routes
 */
router.post('/register', validateRegister, authController.register);
router.post('/login', validateLogin, authController.login);

/**
 * Protected routes
 */
router.get('/me', auth, authController.getMe);
router.put('/profile', auth, validateUpdateProfile, authController.updateProfile);
router.put('/change-password', auth, validateChangePassword, authController.changePassword);
router.get('/logout', auth, authController.logout);

module.exports = router;
