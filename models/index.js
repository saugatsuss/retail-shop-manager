const db = require('../config/database');

// Import all models
const User = require('./User');
const Shop = require('./Shop');
const Item = require('./Item');
const Customer = require('./Customer');

// Define relationships between models
Item.belongsTo(Shop); // Each item belongs to a shop
Shop.hasMany(Item);   // A shop can have many items

Customer.belongsTo(Shop, { 
  constraints: false, // Optional relationship
  as: 'PreferredShop' 
});

// Sync all models with database
db.sync({ force: false }) // Set force: true only in development to drop and recreate tables
  .then(() => {
    console.log('Database & tables created!');
    
    // Create default shops
    return Shop.bulkCreate([
      { name: 'Main Electronics Store', type: 'electronics' },
      { name: 'Main Clothing Store', type: 'clothing' }
    ], { ignoreDuplicates: true });
  })
  .then(() => console.log('Default shops created'))
  .catch(err => console.log('Error creating tables: ', err));

module.exports = {
  User,
  Shop,
  Item,
  Customer
};