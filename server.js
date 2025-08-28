const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/database'); 
// const authRoutes = require('./routes/auth'); // COMMENT THIS OUT FOR NOW

const app = express();
const PORT = process.env.PORT || 5000;

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json());

// Test database connection
db.authenticate()
  .then(() => console.log('Database connected...'))
  .catch(err => console.log('Error: ' + err));

// ===== ROUTES =====
app.get('/', (req, res) => {
  res.json({ message: 'Retail Shop Manager API is running!' });
});

// app.use('/api/auth', authRoutes); // COMMENT THIS OUT FOR NOW

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});