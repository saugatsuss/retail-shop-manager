const express = require('express');
const router = express.Router();

// Test route to make sure auth routes are working
router.get('/test', (req, res) => {
  res.json({ message: 'Auth routes are working!' });
});

module.exports = router;