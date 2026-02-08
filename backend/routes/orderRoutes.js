const express = require('express');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const auth = require('../middleware/auth');

const router = express.Router();

// All order routes require auth
router.use(auth);

// POST /api/orders - Convert current cart into an order, then clear cart
router.post('/', async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart || !cart.items.length) {
      return res.status(400).send('Cart is empty');
    }
    const order = new Order({
      user: req.user._id,
      items: cart.items,
    });
    await order.save();
    cart.items = [];
    await cart.save();
    await order.populate('items');
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// GET /api/orders - List orders for current user
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

module.exports = router;
