import Order from './orderModel.js';
import Cart from '../cart/cartModel.js';
import mongoose from 'mongoose';

// @desc Place an order from the user's cart
export const placeOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.food');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const totalPrice = cart.items.reduce(
      (acc, item) => acc + item.quantity * item.food.price,
      0
    );

    const order = await Order.create({
      user: req.user._id,
      items: cart.items.map((item) => ({
        food: item.food._id,
        quantity: item.quantity,
      })),
      totalPrice,
    });

    // Clear cart after placing order
    cart.items = [];
    await cart.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Failed to place order' });
  }
};

// @desc Get logged-in user's orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.food');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};
