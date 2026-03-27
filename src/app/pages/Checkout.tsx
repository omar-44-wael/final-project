import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { CreditCard, Lock, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getTotalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const requiredFields = Object.entries(formData);
    const hasEmptyField = requiredFields.some(([_, value]) => !value);
    
    if (hasEmptyField) {
      toast.error('Please fill in all fields');
      return;
    }

    // Simulate order placement
    toast.success('Order placed successfully!');
    clearCart();
    navigate('/');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const subtotal = getTotalPrice();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Checkout</h1>
          <p className="text-gray-400">Complete your purchase</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626]"
              >
                <h2 className="text-white font-semibold text-xl mb-6">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] text-white px-4 py-3 rounded-lg border border-[#262626] outline-none focus:border-[#10b981]"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] text-white px-4 py-3 rounded-lg border border-[#262626] outline-none focus:border-[#10b981]"
                      placeholder="Doe"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] text-white px-4 py-3 rounded-lg border border-[#262626] outline-none focus:border-[#10b981]"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] text-white px-4 py-3 rounded-lg border border-[#262626] outline-none focus:border-[#10b981]"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Shipping Address */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626]"
              >
                <h2 className="text-white font-semibold text-xl mb-6">Shipping Address</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] text-white px-4 py-3 rounded-lg border border-[#262626] outline-none focus:border-[#10b981]"
                      placeholder="123 Main Street"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-gray-400 text-sm mb-2 block">City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full bg-[#1a1a1a] text-white px-4 py-3 rounded-lg border border-[#262626] outline-none focus:border-[#10b981]"
                        placeholder="New York"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm mb-2 block">ZIP Code</label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className="w-full bg-[#1a1a1a] text-white px-4 py-3 rounded-lg border border-[#262626] outline-none focus:border-[#10b981]"
                        placeholder="10001"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm mb-2 block">Country</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full bg-[#1a1a1a] text-white px-4 py-3 rounded-lg border border-[#262626] outline-none focus:border-[#10b981]"
                        placeholder="United States"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626]"
              >
                <h2 className="text-white font-semibold text-xl mb-6 flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Payment Method
                </h2>
                <div className="bg-[#10b981]/10 border border-[#10b981]/20 rounded-lg p-4 mb-4">
                  <p className="text-[#10b981] text-sm flex items-center">
                    <Lock className="w-4 h-4 mr-2" />
                    Your payment information is secure and encrypted
                  </p>
                </div>
                <p className="text-gray-400 text-sm">
                  Payment processing would be handled by a secure payment gateway in production.
                  This is a demo checkout flow.
                </p>
              </motion.div>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626] sticky top-24">
                <h2 className="text-white font-semibold text-xl mb-6">Order Summary</h2>

                {/* Cart Items */}
                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} className="flex gap-3">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#1a1a1a] flex-shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm truncate">{item.product.name}</p>
                        <p className="text-gray-400 text-xs">
                          {item.selectedSize} • {item.selectedColor}
                        </p>
                        <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-white text-sm">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pricing */}
                <div className="space-y-3 mb-6 border-t border-[#262626] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Shipping</span>
                    <span className="text-white">
                      {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Tax</span>
                    <span className="text-white">${tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-[#262626] pt-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold text-lg">Total</span>
                    <span className="text-[#10b981] font-bold text-2xl">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#10b981] text-black px-6 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-[#0d9668] transition-all duration-300 hover:scale-105"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Place Order</span>
                </button>
              </div>
            </motion.div>
          </div>
        </form>
      </div>
    </div>
  );
};
