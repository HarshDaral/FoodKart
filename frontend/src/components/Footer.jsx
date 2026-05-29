// src/components/Footer.jsx
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 py-6">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} FoodKart. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
