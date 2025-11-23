const { sequelize } = require('../config/database');
const User = require('./user');
const ApiKey = require('./apiKey');
const Admin = require('./admin');

// Definisi relasi
User.hasMany(ApiKey, { foreignKey: 'userId', as: 'apiKeys' });
ApiKey.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  sequelize,
  User,
  ApiKey,
  Admin
};