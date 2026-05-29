// src/pages/Order.jsx
import { useCartStore } from '../stores/cartStore';
import { useUserStore } from '../stores/userStore';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Order = () => {
  const { items, clearCart } = useCartStore();
  const user = useUserStore(state => state.user);
  const token = useUserStore(state => state.token);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const totalPrice = items.reduce((acc, item) => {
    const price = item.food?.price || 0;
    const qty = item.quantity || 0;
    return acc + qty * price;
  }, 0);

  const handleOrder = async () => {
    if (items.length === 0) return setError('Cart is empty');

    try {
      await axios.post(
        'http://localhost:5000/api/orders',
        { address, city, postalCode, country },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      clearCart();
      navigate('/');
    } catch (err) {
      setError('Failed to place order');
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded mt-6">
      <h2 className="text-2xl font-bold mb-4">Place Your Order</h2>

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Order Summary:</h3>
        {items.map((item, index) => (
          <div key={item.food?._id || index} className="flex justify-between">
            <span>{item.food?.name || 'Unknown item'} x {item.quantity}</span>
            <span>${((item.quantity || 0) * (item.food?.price || 0)).toFixed(2)}</span>
          </div>
        ))}
        <hr className="my-2" />
        <div className="flex justify-between font-semibold">
          <span>Total:</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>

      <h3 className="font-semibold mb-2">Shipping Information</h3>
      <input
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Address"
        className="w-full mb-2 p-2 bg-blue-100 rounded"
      />
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="City"
        className="w-full mb-2 p-2 bg-blue-100 rounded"
      />
      <input
        value={postalCode}
        onChange={(e) => setPostalCode(e.target.value)}
        placeholder="Postal Code"
        className="w-full mb-2 p-2 bg-blue-100 rounded"
      />
      <input
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        placeholder="Country"
        className="w-full mb-2 p-2 bg-blue-100 rounded"
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        onClick={handleOrder}
        className="bg-green-600 text-white py-2 px-4 rounded mt-2 w-full hover:bg-green-700"
      >
        Place Order
      </button>
    </div>
  );
};

export default Order;
