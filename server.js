const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Enable CORS for frontend requests
app.use(express.json()); // Parse JSON bodies

// In-memory data store
const users = [];
const reservations = [];

// Sign Up
app.post('/signup', (req, res) => {
  const { username, email, password } = req.body;
  // Simple check for existing user
  if (users.find(u => u.email === email)) {
    return res.json({ success: false, message: 'Email already registered' });
  }
  users.push({ username, email, password });
  res.json({ success: true, message: 'Registration successful' });
});

// Login
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({ success: true, message: 'Login successful' });
  } else {
    res.json({ success: false, message: 'Invalid credentials' });
  }
});

// Reservation
app.post('/reservation', (req, res) => {
  const { dest, arrival, date, time, passengers } = req.body;
  reservations.push({ dest, arrival, date, time, passengers });
  res.json({ success: true, message: 'Reservation received' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});