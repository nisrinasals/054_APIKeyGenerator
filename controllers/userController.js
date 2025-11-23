const crypto = require('crypto');
const { User, ApiKey } = require('../models');

// Generate random API Key 32 characters
const generateRandomApiKey = () => {
  return crypto.randomBytes(16).toString('hex'); // 32 karakter hex
};

// Generate API Key
exports.generateApiKey = async (req, res) => {
  try {
    const { firstName, lastName, email } = req.body;

    // Validasi input
    if (!firstName || !lastName || !email) {
      return res.status(400).json({
        success: false,
        message: 'First name, last name, and email are required.'
      });
    }

    // Cek atau buat user
    let user = await User.findOne({ where: { email } });
    
    if (!user) {
      user = await User.create({ firstName, lastName, email });
    } else {
      // Update data user jika sudah ada
      await user.update({ firstName, lastName });
    }

    // Generate random API Key (32 karakter)
    const apiKey = generateRandomApiKey();

    // Return API key (belum disimpan ke database)
    res.status(200).json({
      success: true,
      message: 'API Key generated successfully. Copy to save.',
      data: {
        apiKey,
        userId: user.id,
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
      }
    });
  } catch (error) {
    console.error('Error generating API key:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating API key',
      error: error.message
    });
  }
};

// Save API Key (dipanggil saat user copy)
exports.saveApiKey = async (req, res) => {
  try {
    const { apiKey, userId } = req.body;

    if (!apiKey || !userId) {
      return res.status(400).json({
        success: false,
        message: 'API Key and User ID are required.'
      });
    }

    // Cek apakah API key sudah ada
    const existingKey = await ApiKey.findOne({ where: { apiKey } });
    if (existingKey) {
      return res.status(400).json({
        success: false,
        message: 'API Key already saved.'
      });
    }

    // Simpan API key ke database
    const expiresAt = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
    
    const savedKey = await ApiKey.create({
      userId,
      apiKey,
      expiresAt,
      isActive: true
    });

    res.status(201).json({
      success: true,
      message: 'API Key saved successfully.',
      data: savedKey
    });
  } catch (error) {
    console.error('Error saving API key:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving API key',
      error: error.message
    });
  }
};