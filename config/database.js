const { Sequelize } = require('sequelize');
require('dotenv').config();

// Create a connection to the database
const db = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  protocol: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false // This is often needed for free tier hosted DBs
    }
  },
  logging: false // Set to console.log to see raw SQL queries, false for production
});

module.exports = db;