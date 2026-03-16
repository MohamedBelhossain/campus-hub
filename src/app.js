require('dotenv').config();
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
const methodOverride = require('method-override');
const SequelizeStore = require('connect-session-sequelize')(session.Store);
const sequelize = require('../config/database');
const User = require('./models/User');
const Resource = require('./models/Resource');
const { StudyPartner, TeachingAd, PfeHelpPost, ClassifiedAd, Comment, SponsoredAd } = require('./models/index');
const { Op } = require('sequelize');
const routes = require('./routes/index');

const app = express();

// ─── Associations ─────────────────────────────────────────────────────────────
User.hasMany(Resource, { foreignKey: 'user_id', as: 'resources' });
Resource.belongsTo(User, { foreignKey: 'user_id', as: 'author' });
User.hasOne(StudyPartner, { foreignKey: 'user_id', as: 'studyPartnerProfile' });
StudyPartner.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasMany(TeachingAd, { foreignKey: 'user_id', as: 'teachingAds' });
TeachingAd.belongsTo(User, { foreignKey: 'user_id', as: 'tutor' });
User.hasMany(PfeHelpPost, { foreignKey: 'user_id', as: 'pfePosts' });
PfeHelpPost.belongsTo(User, { foreignKey: 'user_id', as: 'author' });
User.hasMany(ClassifiedAd, { foreignKey: 'user_id', as: 'classifiedAds' });
ClassifiedAd.belongsTo(User, { foreignKey: 'user_id', as: 'seller' });
User.hasMany(Comment, { foreignKey: 'user_id', as: 'comments' });
Comment.belongsTo(User, { foreignKey: 'user_id', as: 'author' });

// ─── Session Store ────────────────────────────────────────────────────────────
const sessionStore = new SequelizeStore({ db: sequelize });

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, '../public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'campus_hub_secret',
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 }, // 7 days
}));
app.use(flash());

// ─── View Engine ─────────────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// ─── Global Locals ────────────────────────────────────────────────────────────
app.use(async (req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.currentUser = null;
  res.locals.session = req.session;
  res.locals.appName = process.env.APP_NAME || 'Campus Hub';

  if (req.session.userId) {
    try {
      res.locals.currentUser = await User.findByPk(req.session.userId, { attributes: { exclude: ['password'] } });
    } catch (e) { /* ignore */ }
  }

  // Active sponsored sidebar ads
  try {
    res.locals.sidebarAds = await SponsoredAd.findAll({
      where: { is_active: true, placement: 'sidebar', ends_at: { [Op.gte]: new Date() } },
      limit: 3,
    });
  } catch (e) {
    res.locals.sidebarAds = [];
  }

  next();
});

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/', routes);

// ─── 404 ─────────────────────────────────────────────────────────────────────
app.use((req, res) => res.status(404).render('404', { title: 'Page introuvable' }));

// ─── Error Handler ────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('500', { title: 'Erreur serveur', message: err.message });
});

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected.');
    await sessionStore.sync();
    app.listen(PORT, () => {
      console.log(`🚀 Campus Hub running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to start:', err);
    process.exit(1);
  }
})();

module.exports = app;
