// src/components/Navbar.jsx
import { Link } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';
import { useCartStore } from '../stores/cartStore';

const Navbar = () => {
  const user = useUserStore((state) => state.user);
  const logout = useUserStore((state) => state.logout);
  const cartItems = useCartStore((state) => state.items);

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-green-600">
        FoodKart
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/cart" className="relative text-gray-700 hover:text-green-600">
          🛒
          <span className="absolute -top-2 -right-3 bg-green-500 text-white text-xs px-1 rounded-full">
            {cartItems.length}
          </span>
        </Link>

        {user ? (
          <>
            <span className="text-gray-800 font-medium">{user.name}</span>
            <button
              onClick={logout}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
