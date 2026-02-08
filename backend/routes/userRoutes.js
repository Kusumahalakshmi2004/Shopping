const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// POST /api/users - Create a new user
router.post('/', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).send('Username and password are required.');
    }
    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(400).send('Username already exists.');
    }
    const user = new User({ username, password });
    await user.save();
    res.status(201).send({ message: 'User created', userId: user._id });
  } catch (err) {
    res.status(500).send('Error creating user.');
  }
});

// POST /api/users/login - Login (single-device: block if token exists)
router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user) {
      return res.status(400).send('Invalid username/password');
    }
    if (user.token) {
      return res.status(403).send('User is already logged in on another device.');
    }
    const validPass = await bcrypt.compare(req.body.password, user.password);
    if (!validPass) {
      return res.status(400).send('Invalid username/password');
    }
    const token = jwt.sign(
      { _id: user._id },
      process.env.JWT_SECRET || 'secret'
    );
    user.token = token;
    await user.save();
    res.header('Authorization', token).send({ token });
  } catch (err) {
    res.status(500).send('Error during login.');
  }
});

// POST /api/users/logout - Clear token in DB
router.post('/logout', auth, async (req, res) => {
  try {
    req.user.token = null;
    await req.user.save();
    res.send('Logged out successfully');
  } catch (err) {
    res.status(500).send('Error during logout');
  }
});

module.exports = router;
