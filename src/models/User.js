const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const sequelize = require('../../config/database');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  password: { type: DataTypes.STRING(255), allowNull: false },
  faculty: { type: DataTypes.ENUM('ENSA', 'FST', 'FS', 'FPL', 'ENCG', 'FLSH'), allowNull: true },
  level: { type: DataTypes.STRING(20), allowNull: true },
  profile_picture: { type: DataTypes.STRING(255), allowNull: true },
  bio: { type: DataTypes.TEXT, allowNull: true },
  whatsapp: { type: DataTypes.STRING(30), allowNull: true },
  instagram: { type: DataTypes.STRING(80), allowNull: true },
  role: { type: DataTypes.ENUM('student', 'admin'), defaultValue: 'student' },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
}, {
  tableName: 'users',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  hooks: {
    beforeCreate: async (user) => {
      if (user.password) user.password = await bcrypt.hash(user.password, 12);
    },
    beforeUpdate: async (user) => {
      if (user.changed('password')) user.password = await bcrypt.hash(user.password, 12);
    },
  },
});

User.prototype.validatePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

User.prototype.getAvatarUrl = function () {
  return this.profile_picture ? `/uploads/avatars/${this.profile_picture}` : '/images/default-avatar.png';
};

module.exports = User;
