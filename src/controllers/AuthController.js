const User = require('../models/User');

const AuthController = {
  getRegister: (req, res) => res.render('auth/register', { title: 'Inscription', errors: [], old: {} }),

  postRegister: async (req, res) => {
    const { name, email, password, confirm_password, faculty, level } = req.body;
    const errors = [];

    if (!name || name.trim().length < 2) errors.push('Le nom doit contenir au moins 2 caractères.');
    if (!email || !email.includes('@')) errors.push('Email invalide.');
    if (!password || password.length < 6) errors.push('Le mot de passe doit contenir au moins 6 caractères.');
    if (password !== confirm_password) errors.push('Les mots de passe ne correspondent pas.');
    if (!faculty) errors.push('Veuillez sélectionner votre faculté.');

    if (errors.length) return res.render('auth/register', { title: 'Inscription', errors, old: req.body });

    try {
      const exists = await User.findOne({ where: { email } });
      if (exists) return res.render('auth/register', { title: 'Inscription', errors: ['Cet email est déjà utilisé.'], old: req.body });

      const user = await User.create({ name: name.trim(), email, password, faculty, level: level || null });
      req.session.userId = user.id;
      req.session.userRole = user.role;
      req.session.userName = user.name;
      req.flash('success', `Bienvenue, ${user.name}! Votre compte a été créé.`);
      res.redirect('/dashboard');
    } catch (err) {
      console.error(err);
      res.render('auth/register', { title: 'Inscription', errors: ['Erreur serveur. Réessayez.'], old: req.body });
    }
  },

  getLogin: (req, res) => res.render('auth/login', { title: 'Connexion', errors: [], old: {} }),

  postLogin: async (req, res) => {
    const { email, password } = req.body;
    const errors = [];

    if (!email || !password) errors.push('Email et mot de passe requis.');
    if (errors.length) return res.render('auth/login', { title: 'Connexion', errors, old: req.body });

    try {
      const user = await User.findOne({ where: { email } });
      if (!user || !(await user.validatePassword(password))) {
        return res.render('auth/login', { title: 'Connexion', errors: ['Email ou mot de passe incorrect.'], old: req.body });
      }
      if (!user.is_active) {
        return res.render('auth/login', { title: 'Connexion', errors: ['Compte suspendu. Contactez l\'administration.'], old: req.body });
      }

      req.session.userId = user.id;
      req.session.userRole = user.role;
      req.session.userName = user.name;
      req.flash('success', `Bienvenue, ${user.name}!`);
      res.redirect(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      console.error(err);
      res.render('auth/login', { title: 'Connexion', errors: ['Erreur serveur.'], old: req.body });
    }
  },

  logout: (req, res) => {
    req.session.destroy(() => res.redirect('/'));
  },

  getProfile: async (req, res) => {
    const user = await User.findByPk(req.session.userId);
    res.render('auth/profile', { title: 'Mon Profil', user });
  },

  postProfile: async (req, res) => {
    const { name, faculty, level, bio, whatsapp, instagram } = req.body;
    const user = await User.findByPk(req.session.userId);
    try {
      const updates = { name: name.trim(), faculty, level, bio, whatsapp, instagram };
      if (req.file) updates.profile_picture = req.file.filename;
      await user.update(updates);
      req.session.userName = updates.name;
      req.flash('success', 'Profil mis à jour avec succès.');
      res.redirect('/profile');
    } catch (err) {
      console.error(err);
      req.flash('error', 'Erreur lors de la mise à jour.');
      res.redirect('/profile');
    }
  },
};

module.exports = AuthController;
