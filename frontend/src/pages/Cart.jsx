import { useCartStore } from '../stores/cartStore';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { items, removeItem, clearCart } = useCartStore();
  const navigate = useNavigate();

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">🛒 Your Cart</h2>

      {items.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center border p-4 rounded-lg shadow-sm"
            >
              <div>
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-gray-500">₹{item.price}</p>
              </div>
              <button
                onClick={() => removeItem(item._id)}
                className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-4 flex justify-between items-center">
            <span className="text-xl font-semibold">Total: ₹{total}</span>
            <button
              onClick={clearCart}
              className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-black"
            >
              Clear Cart
            </button>
            <button
              onClick={() => navigate('/order')}
              className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
