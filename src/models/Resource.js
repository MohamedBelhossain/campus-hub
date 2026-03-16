const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Resource = sequelize.define('Resource', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  faculty: { type: DataTypes.ENUM('ENSA', 'FST', 'FS', 'FPL', 'ENCG', 'FLSH'), allowNull: false },
  module: { type: DataTypes.STRING(100), allowNull: false },
  level: { type: DataTypes.STRING(20), allowNull: false },
  type: { type: DataTypes.ENUM('exam', 'td_correction', 'summary', 'course', 'other'), allowNull: false },
  file_path: { type: DataTypes.STRING(255), allowNull: false },
  file_name: { type: DataTypes.STRING(255), allowNull: false },
  file_size: { type: DataTypes.STRING(30), allowNull: true },
  status: { type: DataTypes.ENUM('pending', 'approved', 'rejected'), defaultValue: 'pending' },
  download_count: { type: DataTypes.INTEGER, defaultValue: 0 },
}, {
  tableName: 'resources',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Resource;
