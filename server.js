const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Loads variables from .env file

const db = require('./config/database'); // Import database connection
const authRoutes = require('./routes/auth'); // We will create this next

const app = express();
const PORT = process.env.PORT || 5000;

// ===== MIDDLEWARE =====
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Allows the server to parse JSON data from requests

// Test database connection
db.authenticate()
  .then(() => console.log('Database connected...'))
  .catch(err => console.log('Error: ' + err));

// ===== ROUTES =====
// A simple test route to see if the server is working
app.get('/', (req, res) => {
  res.json({ message: 'Retail Shop Manager API is running!' });
});

// We will mount our auth routes at /api/auth
app.use('/api/auth', authRoutes);

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});