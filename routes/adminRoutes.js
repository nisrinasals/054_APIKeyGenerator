const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');

// POST /api/admin/login - Admin login
router.post('/login', adminController.login);

// GET /api/admin/apikeys - Get all API keys (protected)
router.get('/apikeys', authMiddleware, adminController.getAllApiKeys);

// DELETE /api/admin/apikeys/:id - Delete API key (protected)
router.delete('/apikeys/:id', authMiddleware, adminController.deleteApiKey);

// GET /api/admin/stats - Get dashboard statistics (protected)
router.get('/stats', authMiddleware, adminController.getDashboardStats);

module.exports = router;