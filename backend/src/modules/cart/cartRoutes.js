import express from 'express';
import { getCart, addToCart, removeFromCart } from './cartController.js';
import { protect } from '../../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getCart);
router.post('/', addToCart);
router.delete('/:foodId', removeFromCart);

export default router;
