const path = require('path');
const fs = require('fs');
const Resource = require('../models/Resource');
const User = require('../models/User');
const { Comment } = require('../models/index');
const { Op } = require('sequelize');

const FACULTIES = ['ENSA', 'FST', 'FS', 'FPL', 'ENCG', 'FLSH'];
const TYPES = { exam: 'Examen', td_correction: 'TD Corrigé', summary: 'Résumé', course: 'Cours', other: 'Autre' };
const LEVELS = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'Master 1', 'Master 2', 'Doctorat'];

const ResourceController = {
  index: async (req, res) => {
    const { faculty, type, level, q } = req.query;
    const where = { status: 'approved' };
    if (faculty) where.faculty = faculty;
    if (type) where.type = type;
    if (level) where.level = level;
    if (q) where.title = { [Op.like]: `%${q}%` };

    const resources = await Resource.findAll({
      where,
      order: [['created_at', 'DESC']],
      include: [{ model: User, as: 'author', attributes: ['name', 'faculty'] }],
    });
    res.render('resources/index', { title: 'Ressources Académiques', resources, FACULTIES, TYPES, LEVELS, filters: req.query });
  },

  show: async (req, res) => {
    const resource = await Resource.findByPk(req.params.id, {
      include: [
        { model: User, as: 'author', attributes: ['name', 'faculty', 'profile_picture'] },
      ],
    });
    if (!resource || resource.status !== 'approved') return res.redirect('/resources');
    const comments = await Comment.findAll({
      where: { commentable_type: 'resource', commentable_id: resource.id },
      include: [{ model: User, as: 'author', attributes: ['name', 'profile_picture'] }],
      order: [['created_at', 'ASC']],
    });
    res.render('resources/show', { title: resource.title, resource, comments, TYPES });
  },

  getCreate: (req, res) => res.render('resources/create', { title: 'Déposer une Ressource', FACULTIES, TYPES, LEVELS, errors: [], old: {} }),

  postCreate: async (req, res) => {
    const { title, description, faculty, module, level, type } = req.body;
    const errors = [];
    if (!title) errors.push('Le titre est requis.');
    if (!faculty) errors.push('La faculté est requise.');
    if (!module) errors.push('Le module est requis.');
    if (!level) errors.push('Le niveau est requis.');
    if (!type) errors.push('Le type est requis.');
    if (!req.file) errors.push('Un fichier est requis.');

    if (errors.length) return res.render('resources/create', { title: 'Déposer une Ressource', FACULTIES, TYPES, LEVELS, errors, old: req.body });

    const fileSizeKB = req.file.size / 1024;
    const fileSize = fileSizeKB > 1024 ? `${(fileSizeKB / 1024).toFixed(1)} MB` : `${fileSizeKB.toFixed(0)} KB`;

    await Resource.create({
      user_id: req.session.userId,
      title: title.trim(),
      description: description?.trim(),
      faculty, module: module.trim(), level, type,
      file_path: req.file.filename,
      file_name: req.file.originalname,
      file_size: fileSize,
      status: 'pending',
    });

    req.flash('success', 'Ressource soumise avec succès! Elle sera visible après validation par un administrateur.');
    res.redirect('/resources');
  },

  download: async (req, res) => {
    const resource = await Resource.findByPk(req.params.id);
    if (!resource || resource.status !== 'approved') return res.status(404).send('Fichier introuvable.');

    const filePath = path.join(__dirname, '../../public/uploads/resources', resource.file_path);
    if (!fs.existsSync(filePath)) {
      // In demo, serve a placeholder
      return res.status(404).send('Fichier non disponible pour le moment.');
    }
    await resource.increment('download_count');
    res.download(filePath, resource.file_name);
  },

  postComment: async (req, res) => {
    const { content } = req.body;
    if (content?.trim()) {
      await Comment.create({
        user_id: req.session.userId,
        commentable_type: 'resource',
        commentable_id: req.params.id,
        content: content.trim(),
      });
    }
    res.redirect(`/resources/${req.params.id}`);
  },

  destroy: async (req, res) => {
    const resource = await Resource.findByPk(req.params.id);
    if (resource && (resource.user_id === req.session.userId || req.session.userRole === 'admin')) {
      const filePath = path.join(__dirname, '../../public/uploads/resources', resource.file_path);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      await resource.destroy();
      req.flash('success', 'Ressource supprimée.');
    }
    res.redirect('/resources');
  },
};

module.exports = ResourceController;
