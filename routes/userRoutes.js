const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// POST /api/users/generate - Generate API Key
router.post('/generate', userController.generateApiKey);

// POST /api/users/save - Save API Key setelah di-copy
router.post('/save', userController.saveApiKey);

module.exports = router;