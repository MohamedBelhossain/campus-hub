const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');
const HomeController = require('../controllers/HomeController');
const ResourceController = require('../controllers/ResourceController');
const { StudyPartnerController, TeachingAdController, PfeHelpController, ClassifiedAdController } = require('../controllers/FeatureControllers');
const AdminController = require('../controllers/admin/AdminController');
const { requireAuth, requireAdmin, guestOnly } = require('../middleware/auth');
const { uploadResource, uploadAvatar, uploadSponsored } = require('../middleware/upload');

// ─── Public ───────────────────────────────────────────────────────────────────
router.get('/', HomeController.index);
router.get('/dashboard', requireAuth, HomeController.dashboard);

// ─── Auth ─────────────────────────────────────────────────────────────────────
router.get('/auth/register', guestOnly, AuthController.getRegister);
router.post('/auth/register', guestOnly, AuthController.postRegister);
router.get('/auth/login', guestOnly, AuthController.getLogin);
router.post('/auth/login', guestOnly, AuthController.postLogin);
router.get('/auth/logout', AuthController.logout);
router.get('/profile', requireAuth, AuthController.getProfile);
router.post('/profile', requireAuth, uploadAvatar.single('profile_picture'), AuthController.postProfile);

// ─── Resources ────────────────────────────────────────────────────────────────
router.get('/resources', ResourceController.index);
router.get('/resources/create', requireAuth, ResourceController.getCreate);
router.post('/resources', requireAuth, uploadResource.single('file'), ResourceController.postCreate);
router.get('/resources/:id', ResourceController.show);
router.get('/resources/:id/download', ResourceController.download);
router.post('/resources/:id/comment', requireAuth, ResourceController.postComment);
router.post('/resources/:id/delete', requireAuth, ResourceController.destroy);

// ─── Study Partners ───────────────────────────────────────────────────────────
router.get('/study-partners', StudyPartnerController.index);
router.get('/study-partners/create', requireAuth, StudyPartnerController.getCreate);
router.post('/study-partners', requireAuth, StudyPartnerController.postCreate);

// ─── Teach Me ─────────────────────────────────────────────────────────────────
router.get('/teach-me', TeachingAdController.index);
router.get('/teach-me/create', requireAuth, TeachingAdController.getCreate);
router.post('/teach-me', requireAuth, TeachingAdController.postCreate);
router.post('/teach-me/:id/delete', requireAuth, TeachingAdController.destroy);

// ─── PFE Help ─────────────────────────────────────────────────────────────────
router.get('/pfe-help', PfeHelpController.index);
router.get('/pfe-help/create', requireAuth, PfeHelpController.getCreate);
router.post('/pfe-help', requireAuth, PfeHelpController.postCreate);
router.get('/pfe-help/:id', PfeHelpController.show);
router.post('/pfe-help/:id/comment', requireAuth, PfeHelpController.postComment);
router.post('/pfe-help/:id/delete', requireAuth, PfeHelpController.destroy);

// ─── Classified Ads ───────────────────────────────────────────────────────────
router.get('/classified-ads', ClassifiedAdController.index);
router.get('/classified-ads/create', requireAuth, ClassifiedAdController.getCreate);
router.post('/classified-ads', requireAuth, ClassifiedAdController.postCreate);
router.get('/classified-ads/:id', ClassifiedAdController.show);
router.post('/classified-ads/:id/sold', requireAuth, ClassifiedAdController.markSold);
router.post('/classified-ads/:id/delete', requireAuth, ClassifiedAdController.destroy);

// ─── Admin ────────────────────────────────────────────────────────────────────
router.get('/admin', requireAdmin, AdminController.dashboard);
router.get('/admin/users', requireAdmin, AdminController.users);
router.post('/admin/users/:id/toggle', requireAdmin, AdminController.toggleUser);
router.get('/admin/resources', requireAdmin, AdminController.resources);
router.post('/admin/resources/:id/approve', requireAdmin, AdminController.approveResource);
router.post('/admin/resources/:id/reject', requireAdmin, AdminController.rejectResource);
router.post('/admin/resources/:id/delete', requireAdmin, AdminController.deleteResource);
router.get('/admin/posts', requireAdmin, AdminController.posts);
router.post('/admin/posts/:type/:id/delete', requireAdmin, AdminController.deletePost);
router.get('/admin/sponsored-ads', requireAdmin, AdminController.sponsoredAds);
router.get('/admin/sponsored-ads/create', requireAdmin, AdminController.getCreateSponsoredAd);
router.post('/admin/sponsored-ads', requireAdmin, uploadSponsored.single('image'), AdminController.postCreateSponsoredAd);
router.post('/admin/sponsored-ads/:id/toggle', requireAdmin, AdminController.toggleSponsoredAd);
router.post('/admin/sponsored-ads/:id/delete', requireAdmin, AdminController.deleteSponsoredAd);

module.exports = router;
