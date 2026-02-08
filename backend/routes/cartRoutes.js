const express = require('express');
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

const router = express.Router();

// All cart routes require auth
router.use(auth);

// POST /api/carts - Add item(s) to the user's cart (one cart per user)
router.post('/', async (req, res) => {
  try {
    const { itemId } = req.body;
    if (!itemId) {
      return res.status(400).send('itemId is required');
    }
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }
    if (!cart.items.includes(itemId)) {
      cart.items.push(itemId);
    }
    await cart.save();
    await cart.populate('items');
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

// GET /api/carts - Get current user's cart
router.get('/', async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items');
    if (!cart) {
      cart = { user: req.user._id, items: [] };
    }
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

module.exports = router;
