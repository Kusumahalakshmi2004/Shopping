const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '') || req.body?.token;
    if (!token) {
      return res.status(401).send('Access denied. No token provided.');
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const user = await User.findById(decoded._id);
    if (!user) {
      return res.status(401).send('Invalid token.');
    }
    if (user.token !== token) {
      return res.status(401).send('Token does not match. Please log in again.');
    }
    req.user = user;
    next();
  } catch (err) {
    res.status(401).send('Invalid or expired token.');
  }
};

module.exports = auth;
