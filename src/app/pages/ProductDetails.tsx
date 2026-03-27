import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { Star, ShoppingCart, Heart, Share2, Minus, Plus } from 'lucide-react';
import { mockProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export const ProductDetails = () => {
  const { id } = useParams();
  const product = mockProducts.find(p => p.id === id);
  const { addToCart } = useCart();

  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Product Not Found</h2>
          <Link to="/products" className="text-[#10b981] hover:text-[#0d9668]">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    addToCart(product, selectedColor, selectedSize, quantity);
    toast.success('Added to cart!');
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm mb-8">
          <Link to="/" className="text-gray-400 hover:text-[#10b981]">Home</Link>
          <span className="text-gray-600">/</span>
          <Link to="/products" className="text-gray-400 hover:text-[#10b981]">Products</Link>
          <span className="text-gray-600">/</span>
          <span className="text-white">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="aspect-square rounded-lg overflow-hidden bg-[#0a0a0a] border border-[#262626]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((_, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-lg overflow-hidden bg-[#0a0a0a] border border-[#262626] cursor-pointer hover:border-[#10b981] transition-colors"
                >
                  <img
                    src={product.image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="mb-4">
              <span className="inline-block bg-[#10b981]/10 text-[#10b981] px-3 py-1 rounded-full text-sm font-semibold mb-4">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-[#10b981] text-[#10b981]'
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-white">{product.rating}</span>
                <span className="text-gray-400">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="text-4xl font-bold text-[#10b981] mb-6">
                ${product.price}
              </div>

              {/* Description */}
              <p className="text-gray-400 mb-8 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Color Selection */}
            <div className="mb-6">
              <h3 className="text-white font-semibold mb-3">Color: <span className="text-[#10b981]">{selectedColor}</span></h3>
              <div className="flex items-center space-x-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-12 h-12 rounded-lg border-2 transition-all ${
                      selectedColor === color
                        ? 'border-[#10b981] scale-110'
                        : 'border-[#262626] hover:border-gray-500'
                    }`}
                    style={{
                      backgroundColor: color.toLowerCase() === 'white' ? '#ffffff' : 
                                     color.toLowerCase() === 'black' ? '#000000' :
                                     color.toLowerCase() === 'gray' ? '#6b7280' :
                                     color.toLowerCase() === 'cream' ? '#f5f5dc' :
                                     color.toLowerCase() === 'navy' ? '#1e3a8a' :
                                     color.toLowerCase() === 'olive' ? '#808000' :
                                     '#10b981'
                    }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <h3 className="text-white font-semibold mb-3">Size</h3>
              <div className="grid grid-cols-5 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-lg font-semibold transition-all ${
                      selectedSize === size
                        ? 'bg-[#10b981] text-black'
                        : 'bg-[#1a1a1a] text-gray-400 hover:text-white border border-[#262626]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <h3 className="text-white font-semibold mb-3">Quantity</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center bg-[#1a1a1a] rounded-lg border border-[#262626]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-[#262626] transition-colors"
                  >
                    <Minus className="w-4 h-4 text-white" />
                  </button>
                  <span className="px-6 text-white font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-[#262626] transition-colors"
                  >
                    <Plus className="w-4 h-4 text-white" />
                  </button>
                </div>
                <span className="text-gray-400">
                  Total: <span className="text-[#10b981] font-bold text-xl">${(product.price * quantity).toFixed(2)}</span>
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#10b981] text-black px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-[#0d9668] transition-all duration-300 hover:scale-105"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>
              <button className="bg-[#1a1a1a] text-white p-4 rounded-lg hover:bg-[#262626] transition-colors border border-[#262626]">
                <Heart className="w-5 h-5" />
              </button>
              <button className="bg-[#1a1a1a] text-white p-4 rounded-lg hover:bg-[#262626] transition-colors border border-[#262626]">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Additional Info */}
            <div className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">SKU:</span>
                <span className="text-white">{product.id.toUpperCase()}-{selectedSize}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Category:</span>
                <span className="text-white">{product.category}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Availability:</span>
                <span className="text-[#10b981]">In Stock</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h2 className="text-2xl font-bold text-white mb-8">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((review) => (
              <div key={review} className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626]">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[#10b981] rounded-full flex items-center justify-center font-bold text-black">
                      {String.fromCharCode(64 + review)}
                    </div>
                    <div>
                      <p className="text-white font-semibold">Customer {review}</p>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#10b981] text-[#10b981]" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-gray-400 text-sm">2 days ago</span>
                </div>
                <p className="text-gray-400">
                  Amazing quality! The fit is perfect and the material feels premium. Definitely worth the price.
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
