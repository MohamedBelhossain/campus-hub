const requireAuth = (req, res, next) => {
  if (!req.session.userId) {
    req.flash('error', 'Veuillez vous connecter pour continuer.');
    return res.redirect('/auth/login');
  }
  next();
};

const requireAdmin = (req, res, next) => {
  if (!req.session.userId) {
    return res.redirect('/auth/login');
  }
  if (req.session.userRole !== 'admin') {
    req.flash('error', 'Accès refusé. Réservé aux administrateurs.');
    return res.redirect('/');
  }
  next();
};

const guestOnly = (req, res, next) => {
  if (req.session.userId) {
    return res.redirect('/dashboard');
  }
  next();
};

module.exports = { requireAuth, requireAdmin, guestOnly };
