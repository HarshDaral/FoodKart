import express from 'express';
import {
  getAllFoods,
  createFood,
  updateFood,
  deleteFood,
} from './foodController.js';

const router = express.Router();

// Public: get all food items
router.get('/', getAllFoods);

// Protected: for admin use (add protect middleware if needed)
router.post('/', createFood);
router.put('/:id', updateFood);
router.delete('/:id', deleteFood);

export default router;
