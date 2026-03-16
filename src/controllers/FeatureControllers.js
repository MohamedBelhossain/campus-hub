const User = require('../models/User');
const { StudyPartner, TeachingAd, PfeHelpPost, ClassifiedAd, Comment } = require('../models/index');
const { Op } = require('sequelize');

const FACULTIES = ['ENSA', 'FST', 'FS', 'FPL', 'ENCG', 'FLSH'];
const LEVELS = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'Master 1', 'Master 2', 'Doctorat'];

// ─── Study Partners ───────────────────────────────────────────────────────────
const StudyPartnerController = {
  index: async (req, res) => {
    const { faculty, subject } = req.query;
    const where = { is_active: true };
    if (faculty) where.faculty = faculty;
    if (subject) where.subject = { [Op.like]: `%${subject}%` };
    const partners = await StudyPartner.findAll({ where, order: [['created_at', 'DESC']], include: [{ model: User, as: 'user', attributes: ['name', 'profile_picture', 'level'] }] });
    res.render('study-partners/index', { title: 'Trouver un Partenaire d\'Étude', partners, FACULTIES, filters: req.query });
  },

  getCreate: (req, res) => res.render('study-partners/create', { title: 'Créer un Profil Partenaire', FACULTIES, LEVELS, errors: [], old: {} }),

  postCreate: async (req, res) => {
    const { subject, faculty, level, description, whatsapp, instagram } = req.body;
    const errors = [];
    if (!subject) errors.push('La matière est requise.');
    if (!faculty) errors.push('La faculté est requise.');
    if (!level) errors.push('Le niveau est requis.');
    if (errors.length) return res.render('study-partners/create', { title: 'Créer un Profil Partenaire', FACULTIES, LEVELS, errors, old: req.body });

    const existing = await StudyPartner.findOne({ where: { user_id: req.session.userId } });
    if (existing) {
      await existing.update({ subject, faculty, level, description, whatsapp, instagram, is_active: true });
    } else {
      await StudyPartner.create({ user_id: req.session.userId, subject, faculty, level, description, whatsapp, instagram });
    }
    req.flash('success', 'Profil partenaire d\'étude créé avec succès!');
    res.redirect('/study-partners');
  },
};

// ─── Teaching Ads ─────────────────────────────────────────────────────────────
const TeachingAdController = {
  index: async (req, res) => {
    const { faculty, subject } = req.query;
    const where = { is_active: true };
    if (faculty) where.faculty = faculty;
    if (subject) where.subject = { [Op.like]: `%${subject}%` };
    const ads = await TeachingAd.findAll({ where, order: [['created_at', 'DESC']], include: [{ model: User, as: 'tutor', attributes: ['name', 'profile_picture', 'faculty'] }] });
    res.render('teaching-ads/index', { title: 'Teach Me - Cours Particuliers', ads, FACULTIES, filters: req.query });
  },

  getCreate: (req, res) => res.render('teaching-ads/create', { title: 'Proposer des Cours', FACULTIES, LEVELS, errors: [], old: {} }),

  postCreate: async (req, res) => {
    const { subject, description, price_per_hour, faculty, level, whatsapp, instagram } = req.body;
    const errors = [];
    if (!subject) errors.push('La matière est requise.');
    if (!description) errors.push('La description est requise.');
    if (!price_per_hour || isNaN(price_per_hour)) errors.push('Le prix est requis.');
    if (errors.length) return res.render('teaching-ads/create', { title: 'Proposer des Cours', FACULTIES, LEVELS, errors, old: req.body });

    await TeachingAd.create({ user_id: req.session.userId, subject, description, price_per_hour: parseFloat(price_per_hour), faculty, level, whatsapp, instagram });
    req.flash('success', 'Annonce de cours publiée!');
    res.redirect('/teach-me');
  },

  destroy: async (req, res) => {
    const ad = await TeachingAd.findByPk(req.params.id);
    if (ad && (ad.user_id === req.session.userId || req.session.userRole === 'admin')) await ad.destroy();
    res.redirect('/teach-me');
  },
};

// ─── PFE Help ─────────────────────────────────────────────────────────────────
const PfeHelpController = {
  index: async (req, res) => {
    const { type, faculty } = req.query;
    const where = { is_active: true };
    if (type) where.type = type;
    if (faculty) where.faculty = faculty;
    const posts = await PfeHelpPost.findAll({ where, order: [['created_at', 'DESC']], include: [{ model: User, as: 'author', attributes: ['name', 'profile_picture', 'faculty'] }] });
    res.render('pfe-help/index', { title: 'Aide PFE', posts, FACULTIES, filters: req.query });
  },

  show: async (req, res) => {
    const post = await PfeHelpPost.findByPk(req.params.id, { include: [{ model: User, as: 'author', attributes: ['name', 'profile_picture', 'faculty', 'level'] }] });
    if (!post) return res.redirect('/pfe-help');
    const comments = await Comment.findAll({ where: { commentable_type: 'pfe_help_post', commentable_id: post.id }, include: [{ model: User, as: 'author', attributes: ['name', 'profile_picture'] }], order: [['created_at', 'ASC']] });
    res.render('pfe-help/show', { title: post.title, post, comments });
  },

  getCreate: (req, res) => res.render('pfe-help/create', { title: 'Publier une Annonce PFE', FACULTIES, errors: [], old: {} }),

  postCreate: async (req, res) => {
    const { title, description, type, faculty, price, technologies, whatsapp, instagram } = req.body;
    const errors = [];
    if (!title) errors.push('Le titre est requis.');
    if (!description) errors.push('La description est requise.');
    if (!type) errors.push('Le type est requis.');
    if (errors.length) return res.render('pfe-help/create', { title: 'Publier une Annonce PFE', FACULTIES, errors, old: req.body });

    await PfeHelpPost.create({ user_id: req.session.userId, title, description, type, faculty, price: price ? parseFloat(price) : null, technologies, whatsapp, instagram });
    req.flash('success', 'Annonce PFE publiée!');
    res.redirect('/pfe-help');
  },

  postComment: async (req, res) => {
    const { content } = req.body;
    if (content?.trim()) {
      await Comment.create({ user_id: req.session.userId, commentable_type: 'pfe_help_post', commentable_id: req.params.id, content: content.trim() });
    }
    res.redirect(`/pfe-help/${req.params.id}`);
  },

  destroy: async (req, res) => {
    const post = await PfeHelpPost.findByPk(req.params.id);
    if (post && (post.user_id === req.session.userId || req.session.userRole === 'admin')) await post.destroy();
    res.redirect('/pfe-help');
  },
};

// ─── Classified Ads ───────────────────────────────────────────────────────────
const CATEGORIES = { room_rental: 'Location Chambre', laptop: 'Ordinateur', books: 'Livres', tutoring: 'Cours Particuliers', other: 'Autre' };

const ClassifiedAdController = {
  index: async (req, res) => {
    const { category, q } = req.query;
    const where = { is_sold: false };
    if (category) where.category = category;
    if (q) where.title = { [Op.like]: `%${q}%` };
    const ads = await ClassifiedAd.findAll({ where, order: [['created_at', 'DESC']], include: [{ model: User, as: 'seller', attributes: ['name', 'profile_picture'] }] });
    res.render('classified-ads/index', { title: 'Petites Annonces', ads, CATEGORIES, filters: req.query });
  },

  show: async (req, res) => {
    const ad = await ClassifiedAd.findByPk(req.params.id, { include: [{ model: User, as: 'seller', attributes: ['name', 'profile_picture', 'faculty'] }] });
    if (!ad) return res.redirect('/classified-ads');
    res.render('classified-ads/show', { title: ad.title, ad, CATEGORIES });
  },

  getCreate: (req, res) => res.render('classified-ads/create', { title: 'Publier une Annonce', CATEGORIES, errors: [], old: {} }),

  postCreate: async (req, res) => {
    const { title, category, description, price, location, contact } = req.body;
    const errors = [];
    if (!title) errors.push('Le titre est requis.');
    if (!category) errors.push('La catégorie est requise.');
    if (!description) errors.push('La description est requise.');
    if (!contact) errors.push('Le contact est requis.');
    if (errors.length) return res.render('classified-ads/create', { title: 'Publier une Annonce', CATEGORIES, errors, old: req.body });

    await ClassifiedAd.create({ user_id: req.session.userId, title, category, description, price: price ? parseFloat(price) : null, location, contact });
    req.flash('success', 'Annonce publiée!');
    res.redirect('/classified-ads');
  },

  markSold: async (req, res) => {
    const ad = await ClassifiedAd.findByPk(req.params.id);
    if (ad && ad.user_id === req.session.userId) await ad.update({ is_sold: true });
    res.redirect('/dashboard');
  },

  destroy: async (req, res) => {
    const ad = await ClassifiedAd.findByPk(req.params.id);
    if (ad && (ad.user_id === req.session.userId || req.session.userRole === 'admin')) await ad.destroy();
    res.redirect('/classified-ads');
  },
};

module.exports = { StudyPartnerController, TeachingAdController, PfeHelpController, ClassifiedAdController };
