const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

// ─── Study Partner ────────────────────────────────────────────────────────────
const StudyPartner = sequelize.define('StudyPartner', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  subject: { type: DataTypes.STRING(100), allowNull: false },
  faculty: { type: DataTypes.ENUM('ENSA', 'FST', 'FS', 'FPL', 'ENCG', 'FLSH'), allowNull: false },
  level: { type: DataTypes.STRING(20), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  whatsapp: { type: DataTypes.STRING(30), allowNull: true },
  instagram: { type: DataTypes.STRING(80), allowNull: true },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'study_partners', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

// ─── Teaching Ad ──────────────────────────────────────────────────────────────
const TeachingAd = sequelize.define('TeachingAd', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  subject: { type: DataTypes.STRING(100), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  price_per_hour: { type: DataTypes.DECIMAL(8, 2), allowNull: false },
  faculty: { type: DataTypes.ENUM('ENSA', 'FST', 'FS', 'FPL', 'ENCG', 'FLSH'), allowNull: true },
  level: { type: DataTypes.STRING(20), allowNull: true },
  whatsapp: { type: DataTypes.STRING(30), allowNull: true },
  instagram: { type: DataTypes.STRING(80), allowNull: true },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'teaching_ads', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

// ─── PFE Help Post ────────────────────────────────────────────────────────────
const PfeHelpPost = sequelize.define('PfeHelpPost', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  type: { type: DataTypes.ENUM('request', 'offer'), allowNull: false },
  faculty: { type: DataTypes.ENUM('ENSA', 'FST', 'FS', 'FPL', 'ENCG', 'FLSH'), allowNull: true },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
  technologies: { type: DataTypes.STRING(255), allowNull: true },
  whatsapp: { type: DataTypes.STRING(30), allowNull: true },
  instagram: { type: DataTypes.STRING(80), allowNull: true },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'pfe_help_posts', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

// ─── Classified Ad ────────────────────────────────────────────────────────────
const ClassifiedAd = sequelize.define('ClassifiedAd', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  category: { type: DataTypes.ENUM('room_rental', 'laptop', 'books', 'tutoring', 'other'), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
  location: { type: DataTypes.STRING(100), allowNull: true },
  contact: { type: DataTypes.STRING(100), allowNull: false },
  is_sold: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'classified_ads', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

// ─── Comment ──────────────────────────────────────────────────────────────────
const Comment = sequelize.define('Comment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  commentable_type: { type: DataTypes.STRING(50), allowNull: false }, // 'resource', 'pfe_help_post'
  commentable_id: { type: DataTypes.INTEGER, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
}, { tableName: 'comments', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

// ─── Sponsored Ad ─────────────────────────────────────────────────────────────
const SponsoredAd = sequelize.define('SponsoredAd', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  business_name: { type: DataTypes.STRING(150), allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  image: { type: DataTypes.STRING(255), allowNull: true },
  link: { type: DataTypes.STRING(500), allowNull: true },
  contact: { type: DataTypes.STRING(100), allowNull: false },
  placement: { type: DataTypes.ENUM('sidebar', 'banner', 'feed'), defaultValue: 'sidebar' },
  starts_at: { type: DataTypes.DATEONLY, allowNull: false },
  ends_at: { type: DataTypes.DATEONLY, allowNull: false },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  click_count: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: 'sponsored_ads', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' });

module.exports = { StudyPartner, TeachingAd, PfeHelpPost, ClassifiedAd, Comment, SponsoredAd };
