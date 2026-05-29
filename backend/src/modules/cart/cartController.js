import mongoose from 'mongoose';
import Cart from './cartModel.js';

// @desc Get user's cart
export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.food');
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching cart' });
  }
};

// @desc Add item to cart
export const addToCart = async (req, res) => {
  const { foodId, quantity } = req.body;

  if (!mongoose.Types.ObjectId.isValid(foodId)) {
    return res.status(400).json({ message: 'Invalid food ID' });
  }

  try {
    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const itemIndex = cart.items.findIndex((item) => item.food.toString() === foodId);

    if (itemIndex > -1) {
      // If item exists, update quantity
      cart.items[itemIndex].quantity += quantity;
    } else {
      // If item doesn't exist, add new
      cart.items.push({ food: foodId, quantity });
    }

    const updatedCart = await cart.save();
    res.status(201).json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: 'Server error while adding to cart' });
  }
};

// @desc Remove item from cart
export const removeFromCart = async (req, res) => {
  const { foodId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(foodId)) {
    return res.status(400).json({ message: 'Invalid food ID' });
  }

  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    cart.items = cart.items.filter((item) => item.food.toString() !== foodId);
    await cart.save();

    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ message: 'Server error while removing from cart' });
  }
};
