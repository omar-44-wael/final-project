import { Link } from 'react-router';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types/product';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Link to={`/product/${product.id}`}>
        <div className="bg-[#0a0a0a] rounded-lg overflow-hidden border border-[#262626] hover:border-[#10b981] transition-all duration-300">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-[#1a1a1a]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            {/* Quick Add Button */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <button className="bg-[#10b981] text-black px-6 py-2 rounded-lg font-semibold flex items-center space-x-2 hover:bg-[#0d9668] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <ShoppingCart className="w-4 h-4" />
                <span>Quick Add</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-white font-semibold mb-1">{product.name}</h3>
                <p className="text-gray-400 text-sm">{product.category}</p>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 fill-[#10b981] text-[#10b981]" />
                <span className="text-white text-sm">{product.rating}</span>
              </div>
            </div>

            {/* Colors */}
            <div className="flex items-center space-x-2 mb-3">
              {product.colors.slice(0, 3).map((color, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded-full border border-gray-600"
                  style={{
                    backgroundColor: color.toLowerCase() === 'white' ? '#ffffff' : 
                                   color.toLowerCase() === 'black' ? '#000000' :
                                   color.toLowerCase() === 'gray' ? '#6b7280' :
                                   color.toLowerCase() === 'cream' ? '#f5f5dc' :
                                   color.toLowerCase() === 'navy' ? '#1e3a8a' :
                                   color.toLowerCase() === 'olive' ? '#808000' :
                                   '#10b981'
                  }}
                />
              ))}
              {product.colors.length > 3 && (
                <span className="text-gray-400 text-xs">+{product.colors.length - 3}</span>
              )}
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <span className="text-[#10b981] font-bold text-lg">${product.price}</span>
              <span className="text-gray-400 text-xs">{product.reviews} reviews</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
