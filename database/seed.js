require('dotenv').config();
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');
const User = require('../src/models/User');
const Resource = require('../src/models/Resource');
const { StudyPartner, TeachingAd, PfeHelpPost, ClassifiedAd, SponsoredAd } = require('../src/models/index');

(async () => {
  try {
    await sequelize.authenticate();

    // Admin
    await User.create({
      name: 'Admin Campus Hub',
      email: 'admin@campushub.ma',
      password: 'admin123',
      role: 'admin',
      faculty: 'ENSA',
      level: 'Admin',
      bio: 'Administrateur de la plateforme Campus Hub.',
    });

    // Sample students
    const s1 = await User.create({
      name: 'Yassine El Amrani',
      email: 'yassine@ensa.ac.ma',
      password: 'password',
      faculty: 'ENSA',
      level: 'S5',
      bio: 'Étudiant en génie informatique.',
      whatsapp: '0612345678',
      instagram: 'yassine.ensa',
    });

    const s2 = await User.create({
      name: 'Salma Benali',
      email: 'salma@fst.ac.ma',
      password: 'password',
      faculty: 'FST',
      level: 'S3',
      bio: 'Passionnée par les mathématiques et la physique.',
      whatsapp: '0698765432',
    });

    const s3 = await User.create({
      name: 'Hamza Tazi',
      email: 'hamza@fs.ac.ma',
      password: 'password',
      faculty: 'FS',
      level: 'Master 1',
      whatsapp: '0611223344',
    });

    // Resources
    await Resource.create({
      user_id: s1.id,
      title: 'Examen Final Analyse S1 2023',
      description: 'Examen final du module Analyse Mathématique - Session de janvier 2023.',
      faculty: 'ENSA',
      module: 'Analyse Mathématique',
      level: 'S1',
      type: 'exam',
      file_path: 'sample-exam.pdf',
      file_name: 'analyse_s1_2023.pdf',
      file_size: '1.2 MB',
      status: 'approved',
    });

    await Resource.create({
      user_id: s2.id,
      title: 'Résumé Mécanique Quantique',
      description: 'Résumé complet du cours de mécanique quantique avec exercices résolus.',
      faculty: 'FST',
      module: 'Mécanique Quantique',
      level: 'S5',
      type: 'summary',
      file_path: 'sample-summary.pdf',
      file_name: 'mecaniqe_quantique_resume.pdf',
      file_size: '3.5 MB',
      status: 'approved',
    });

    await Resource.create({
      user_id: s1.id,
      title: 'TD Corrigé Algorithmique S3',
      description: 'Correction complète des TDs d\'algorithmique et structures de données.',
      faculty: 'ENSA',
      module: 'Algorithmique',
      level: 'S3',
      type: 'td_correction',
      file_path: 'sample-td.pdf',
      file_name: 'td_algo_s3_corrige.pdf',
      file_size: '2.1 MB',
      status: 'approved',
    });

    // Study Partners
    await StudyPartner.create({
      user_id: s1.id,
      subject: 'Algorithmique & C++',
      faculty: 'ENSA',
      level: 'S3',
      description: 'Je cherche un binôme pour réviser les TPs d\'algorithmique et préparer les examens ensemble. Disponible le soir et le week-end.',
      whatsapp: '0612345678',
    });

    await StudyPartner.create({
      user_id: s2.id,
      subject: 'Analyse & Algèbre',
      faculty: 'FST',
      level: 'S1',
      description: 'Cherche partenaire d\'étude pour les modules de maths en S1. Je suis disponible en bibliothèque.',
      whatsapp: '0698765432',
      instagram: 'salma.study',
    });

    // Teaching Ads
    await TeachingAd.create({
      user_id: s1.id,
      subject: 'Programmation C / C++',
      description: 'Je propose des cours particuliers en C et C++ pour les étudiants de S1 à S3. Avec exercices pratiques et projets.',
      price_per_hour: 80,
      faculty: 'ENSA',
      level: 'S1,S2,S3',
      whatsapp: '0612345678',
    });

    await TeachingAd.create({
      user_id: s3.id,
      subject: 'Analyse & Algèbre Générale',
      description: 'Cours de soutien en mathématiques (Analyse, Algèbre). 3 ans d\'expérience, résultats garantis.',
      price_per_hour: 60,
      whatsapp: '0611223344',
      instagram: 'hamza.math',
    });

    // PFE Help Posts
    await PfeHelpPost.create({
      user_id: s1.id,
      title: 'Développement Application Web PFE - Laravel + React',
      description: 'Je propose de réaliser votre PFE en développement web. Stack: Laravel, React, MySQL. Livraison avec documentation complète.',
      type: 'offer',
      faculty: 'ENSA',
      price: 2500,
      technologies: 'Laravel, React, MySQL, Docker',
      whatsapp: '0612345678',
    });

    await PfeHelpPost.create({
      user_id: s2.id,
      title: 'Cherche aide pour PFE en Machine Learning',
      description: 'J\'ai besoin d\'aide pour la partie implémentation de mon PFE sur la classification d\'images avec deep learning.',
      type: 'request',
      faculty: 'FST',
      price: 500,
      technologies: 'Python, TensorFlow, Keras',
      whatsapp: '0698765432',
    });

    // Classified Ads
    await ClassifiedAd.create({
      user_id: s2.id,
      title: 'Chambre meublée proche FST - 1200 DH/mois',
      category: 'room_rental',
      description: 'Belle chambre meublée, 15m², avec wifi, eau et électricité inclus. À 5 min à pied de la FST.',
      price: 1200,
      location: 'Martil, Tétouan',
      contact: '0698765432',
    });

    await ClassifiedAd.create({
      user_id: s3.id,
      title: 'Laptop HP ProBook à vendre - 3500 DH',
      category: 'laptop',
      description: 'HP ProBook 450 G7, i5-10ème gen, 8GB RAM, 256GB SSD, parfait état. Vente cause upgrade.',
      price: 3500,
      contact: '0611223344',
    });

    // Sponsored Ads
    await SponsoredAd.create({
      business_name: 'CopyPress Tétouan',
      title: 'Impression & Reliure PFE - Prix Étudiants',
      description: 'Impression couleur, reliure thermique et spirale pour votre PFE. Tarifs spéciaux étudiants UAE.',
      contact: '0539123456',
      placement: 'sidebar',
      starts_at: '2024-01-01',
      ends_at: '2025-12-31',
      is_active: true,
    });

    console.log('✅ Database seeded successfully!');
    console.log('📧 Admin: admin@campushub.ma / admin123');
    console.log('📧 Student: yassine@ensa.ac.ma / password');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
})();
