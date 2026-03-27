import { Link } from 'react-router';
import { Home, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-[#10b981] mb-4">404</h1>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Page Not Found</h2>
          <p className="text-gray-400 text-lg mb-8">
            Oops! The page you're looking for doesn't exist.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 bg-[#10b981] text-black px-8 py-4 rounded-lg font-semibold hover:bg-[#0d9668] transition-all duration-300 hover:scale-105"
          >
            <Home className="w-5 h-5" />
            <span>Go Home</span>
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-all duration-300"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Shop Products</span>
          </Link>
        </div>

        <div className="mt-12">
          <p className="text-gray-500 text-sm">
            Lost? Check out our amazing t-shirt collection instead!
          </p>
        </div>
      </motion.div>
    </div>
  );
};
