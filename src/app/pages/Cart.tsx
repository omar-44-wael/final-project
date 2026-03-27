import { Link } from 'react-router';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <ShoppingBag className="w-24 h-24 text-gray-600 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-white mb-4">Your cart is empty</h2>
          <p className="text-gray-400 mb-8">Add some products to get started!</p>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 bg-[#10b981] text-black px-8 py-4 rounded-lg font-semibold hover:bg-[#0d9668] transition-all duration-300"
          >
            <span>Shop Now</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Shopping Cart</h1>
          <p className="text-gray-400">{cart.length} items in your cart</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <motion.div
                key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626] flex flex-col sm:flex-row gap-6"
              >
                {/* Product Image */}
                <div className="w-full sm:w-32 h-32 rounded-lg overflow-hidden bg-[#1a1a1a] flex-shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <Link
                        to={`/product/${item.product.id}`}
                        className="text-white font-semibold hover:text-[#10b981] transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-gray-400 text-sm mt-1">
                        Color: {item.selectedColor} | Size: {item.selectedSize}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                      className="text-red-500 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Quantity Controls */}
                    <div className="flex items-center bg-[#1a1a1a] rounded-lg border border-[#262626]">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity - 1)}
                        className="p-2 hover:bg-[#262626] transition-colors"
                      >
                        <Minus className="w-4 h-4 text-white" />
                      </button>
                      <span className="px-4 text-white font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity + 1)}
                        className="p-2 hover:bg-[#262626] transition-colors"
                      >
                        <Plus className="w-4 h-4 text-white" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="text-[#10b981] font-bold text-xl">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-gray-400 text-sm">
                        ${item.product.price} each
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626] sticky top-24">
              <h2 className="text-white font-semibold text-xl mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white">${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Shipping</span>
                  <span className="text-white">
                    {getTotalPrice() > 50 ? 'FREE' : '$5.99'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Tax</span>
                  <span className="text-white">${(getTotalPrice() * 0.08).toFixed(2)}</span>
                </div>
                
                {getTotalPrice() > 50 && (
                  <div className="bg-[#10b981]/10 border border-[#10b981]/20 rounded-lg p-3">
                    <p className="text-[#10b981] text-sm font-semibold">
                      🎉 You qualify for free shipping!
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-[#262626] pt-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-white font-semibold text-lg">Total</span>
                  <span className="text-[#10b981] font-bold text-2xl">
                    ${(getTotalPrice() + (getTotalPrice() > 50 ? 0 : 5.99) + getTotalPrice() * 0.08).toFixed(2)}
                  </span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full bg-[#10b981] text-black px-6 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-[#0d9668] transition-all duration-300 hover:scale-105 mb-4"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to="/products"
                className="w-full bg-transparent border border-[#262626] text-white px-6 py-4 rounded-lg font-semibold flex items-center justify-center hover:bg-[#1a1a1a] transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
