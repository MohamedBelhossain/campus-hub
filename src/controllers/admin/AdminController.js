const User = require('../../models/User');
const Resource = require('../../models/Resource');
const { StudyPartner, TeachingAd, PfeHelpPost, ClassifiedAd, SponsoredAd } = require('../../models/index');
const { Op } = require('sequelize');

const AdminController = {
  dashboard: async (req, res) => {
    const [userCount, resourceCount, pendingCount, adCount] = await Promise.all([
      User.count(),
      Resource.count({ where: { status: 'approved' } }),
      Resource.count({ where: { status: 'pending' } }),
      ClassifiedAd.count({ where: { is_sold: false } }),
    ]);
    const recentUsers = await User.findAll({ order: [['created_at', 'DESC']], limit: 5 });
    const pendingResources = await Resource.findAll({ where: { status: 'pending' }, limit: 5, include: [{ model: User, as: 'author', attributes: ['name'] }] });
    res.render('admin/dashboard', { title: 'Admin - Campus Hub', userCount, resourceCount, pendingCount, adCount, recentUsers, pendingResources });
  },

  users: async (req, res) => {
    const users = await User.findAll({ order: [['created_at', 'DESC']] });
    res.render('admin/users', { title: 'Gestion des Utilisateurs', users });
  },

  toggleUser: async (req, res) => {
    const user = await User.findByPk(req.params.id);
    if (user && user.role !== 'admin') await user.update({ is_active: !user.is_active });
    req.flash('success', 'Statut utilisateur mis à jour.');
    res.redirect('/admin/users');
  },

  resources: async (req, res) => {
    const { status } = req.query;
    const where = {};
    if (status) where.status = status;
    const resources = await Resource.findAll({ where, order: [['created_at', 'DESC']], include: [{ model: User, as: 'author', attributes: ['name', 'faculty'] }] });
    res.render('admin/resources', { title: 'Gestion des Ressources', resources, currentStatus: status || 'all' });
  },

  approveResource: async (req, res) => {
    await Resource.update({ status: 'approved' }, { where: { id: req.params.id } });
    req.flash('success', 'Ressource approuvée.');
    res.redirect('/admin/resources?status=pending');
  },

  rejectResource: async (req, res) => {
    await Resource.update({ status: 'rejected' }, { where: { id: req.params.id } });
    req.flash('success', 'Ressource rejetée.');
    res.redirect('/admin/resources?status=pending');
  },

  deleteResource: async (req, res) => {
    await Resource.destroy({ where: { id: req.params.id } });
    req.flash('success', 'Ressource supprimée.');
    res.redirect('/admin/resources');
  },

  sponsoredAds: async (req, res) => {
    const ads = await SponsoredAd.findAll({ order: [['created_at', 'DESC']] });
    res.render('admin/sponsored-ads', { title: 'Annonces Sponsorisées', ads });
  },

  getCreateSponsoredAd: (req, res) => res.render('admin/sponsored-ads-create', { title: 'Nouvelle Annonce Sponsorisée', errors: [], old: {} }),

  postCreateSponsoredAd: async (req, res) => {
    const { business_name, title, description, link, contact, placement, starts_at, ends_at } = req.body;
    const errors = [];
    if (!business_name) errors.push('Le nom de l\'entreprise est requis.');
    if (!title) errors.push('Le titre est requis.');
    if (!contact) errors.push('Le contact est requis.');
    if (!starts_at || !ends_at) errors.push('Les dates sont requises.');
    if (errors.length) return res.render('admin/sponsored-ads-create', { title: 'Nouvelle Annonce Sponsorisée', errors, old: req.body });

    await SponsoredAd.create({ business_name, title, description, link, contact, placement: placement || 'sidebar', starts_at, ends_at, image: req.file?.filename || null });
    req.flash('success', 'Annonce sponsorisée créée.');
    res.redirect('/admin/sponsored-ads');
  },

  toggleSponsoredAd: async (req, res) => {
    const ad = await SponsoredAd.findByPk(req.params.id);
    if (ad) await ad.update({ is_active: !ad.is_active });
    res.redirect('/admin/sponsored-ads');
  },

  deleteSponsoredAd: async (req, res) => {
    await SponsoredAd.destroy({ where: { id: req.params.id } });
    req.flash('success', 'Annonce supprimée.');
    res.redirect('/admin/sponsored-ads');
  },

  posts: async (req, res) => {
    const [teachingAds, pfePosts, classifiedAds, studyPartners] = await Promise.all([
      TeachingAd.findAll({ order: [['created_at', 'DESC']], include: [{ model: User, as: 'tutor', attributes: ['name'] }] }),
      PfeHelpPost.findAll({ order: [['created_at', 'DESC']], include: [{ model: User, as: 'author', attributes: ['name'] }] }),
      ClassifiedAd.findAll({ order: [['created_at', 'DESC']], include: [{ model: User, as: 'seller', attributes: ['name'] }] }),
      StudyPartner.findAll({ order: [['created_at', 'DESC']], include: [{ model: User, as: 'user', attributes: ['name'] }] }),
    ]);
    res.render('admin/posts', { title: 'Gestion des Publications', teachingAds, pfePosts, classifiedAds, studyPartners });
  },

  deletePost: async (req, res) => {
    const { type, id } = req.params;
    const models = { teaching: TeachingAd, pfe: PfeHelpPost, classified: ClassifiedAd, partner: StudyPartner };
    const Model = models[type];
    if (Model) await Model.destroy({ where: { id } });
    req.flash('success', 'Publication supprimée.');
    res.redirect('/admin/posts');
  },
};

module.exports = AdminController;
