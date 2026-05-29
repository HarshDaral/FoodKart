import Food from './foodModel.js';

// GET all food items
export const getAllFoods = async (req, res) => {
  const foods = await Food.find();
  res.json(foods);
};

// POST create a new food item
export const createFood = async (req, res) => {
  const { name, image, price, category, description } = req.body;

  const food = new Food({ name, image, price, category, description });
  const saved = await food.save();

  res.status(201).json(saved);
};

// PUT update a food item
export const updateFood = async (req, res) => {
  const { id } = req.params;
  const updated = await Food.findByIdAndUpdate(id, req.body, { new: true });

  if (!updated) return res.status(404).json({ message: 'Food not found' });

  res.json(updated);
};

// DELETE food item
export const deleteFood = async (req, res) => {
  const { id } = req.params;
  const deleted = await Food.findByIdAndDelete(id);

  if (!deleted) return res.status(404).json({ message: 'Food not found' });

  res.json({ message: 'Food deleted successfully' });
};
