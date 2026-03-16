require('dotenv').config();
const sequelize = require('../config/database');
const User = require('../src/models/User');
const Resource = require('../src/models/Resource');
const { StudyPartner, TeachingAd, PfeHelpPost, ClassifiedAd, Comment, SponsoredAd } = require('../src/models/index');

// Set up associations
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

const fresh = process.argv.includes('--fresh');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established.');
    await sequelize.sync({ force: fresh, alter: !fresh });
    console.log(`✅ All tables ${fresh ? 'recreated' : 'synced'} successfully.`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Migration failed:', err);
    process.exit(1);
  }
})();
