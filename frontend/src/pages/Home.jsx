import { useEffect } from 'react';
import { useFoodStore } from '../stores/foodStore';
import { useCartStore } from '../stores/cartStore';
import ImageCarousel from '../components/ImageCarousel'; // Import carousel

const Home = () => {
  const { foods, loading, error, fetchFoods } = useFoodStore();
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    fetchFoods();
  }, []);

  return (
    <div className="p-4">
      <ImageCarousel />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {loading && <p>Loading food...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {foods.map((food) => (
          <div
            key={food._id}
            className="border rounded-xl p-4 shadow hover:shadow-md transition"
          >
            <h2 className="text-lg font-semibold">{food.name}</h2>
            <p className="text-gray-600">₹{food.price}</p>
            <p className="text-sm text-gray-500">{food.description}</p>
            <button
              onClick={() => addItem(food)}
              className="mt-2 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
