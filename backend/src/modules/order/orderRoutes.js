import express from 'express';
import { placeOrder, getMyOrders } from './orderController.js';
import { protect } from '../../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/', placeOrder);
router.get('/', getMyOrders);

export default router;
