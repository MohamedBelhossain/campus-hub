const User = require('../models/User');
const Resource = require('../models/Resource');
const { StudyPartner, TeachingAd, PfeHelpPost, ClassifiedAd, SponsoredAd } = require('../models/index');
const { Op } = require('sequelize');

const HomeController = {
  index: async (req, res) => {
    try {
      const [resources, partners, teachingAds, pfePosts, classifiedAds, sponsoredAds] = await Promise.all([
        Resource.findAll({ where: { status: 'approved' }, limit: 6, order: [['created_at', 'DESC']], include: [{ model: User, as: 'author', attributes: ['name', 'faculty'] }] }),
        StudyPartner.findAll({ where: { is_active: true }, limit: 4, order: [['created_at', 'DESC']], include: [{ model: User, as: 'user', attributes: ['name', 'profile_picture'] }] }),
        TeachingAd.findAll({ where: { is_active: true }, limit: 4, order: [['created_at', 'DESC']], include: [{ model: User, as: 'tutor', attributes: ['name', 'profile_picture'] }] }),
        PfeHelpPost.findAll({ where: { is_active: true }, limit: 4, order: [['created_at', 'DESC']], include: [{ model: User, as: 'author', attributes: ['name', 'faculty'] }] }),
        ClassifiedAd.findAll({ where: { is_sold: false }, limit: 4, order: [['created_at', 'DESC']], include: [{ model: User, as: 'seller', attributes: ['name'] }] }),
        SponsoredAd.findAll({ where: { is_active: true, placement: 'banner', ends_at: { [Op.gte]: new Date() } }, limit: 2 }),
      ]);
      res.render('home', { title: 'Campus Hub - Université Abdelmalek Essaâdi', resources, partners, teachingAds, pfePosts, classifiedAds, sponsoredAds });
    } catch (err) {
      console.error(err);
      res.render('home', { title: 'Campus Hub', resources: [], partners: [], teachingAds: [], pfePosts: [], classifiedAds: [], sponsoredAds: [] });
    }
  },

  dashboard: async (req, res) => {
    try {
      const user = await User.findByPk(req.session.userId);
      const [myResources, myAds, myPfePosts] = await Promise.all([
        Resource.findAll({ where: { user_id: req.session.userId }, order: [['created_at', 'DESC']], limit: 5 }),
        ClassifiedAd.findAll({ where: { user_id: req.session.userId }, order: [['created_at', 'DESC']], limit: 5 }),
        PfeHelpPost.findAll({ where: { user_id: req.session.userId }, order: [['created_at', 'DESC']], limit: 5 }),
      ]);
      res.render('dashboard', { title: 'Tableau de Bord', user, myResources, myAds, myPfePosts });
    } catch (err) {
      console.error(err);
      res.redirect('/');
    }
  },
};

module.exports = HomeController;
