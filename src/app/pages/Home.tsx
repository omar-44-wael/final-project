import { Link } from 'react-router';
import { ArrowRight, Sparkles, Truck, Shield, Zap } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { mockProducts } from '../data/products';
import { motion } from 'motion/react';

export const Home = () => {
  const featuredProducts = mockProducts.slice(0, 4);
  const categories = [
    { name: 'Men', image: 'https://images.unsplash.com/photo-1643387848945-da63360662f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500' },
    { name: 'Women', image: 'https://images.unsplash.com/photo-1666358085449-a10a39f33942?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500' },
    { name: 'Oversized', image: 'https://images.unsplash.com/photo-1722310752951-4d459d28c678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500' },
    { name: 'Streetwear', image: 'https://images.unsplash.com/photo-1657016028615-0157f9e43678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black z-10" />
        <img
          src="https://images.unsplash.com/photo-1718043032802-4254f7fcbb5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0c2hpcnQlMjBoZXJvJTIwYmFubmVyJTIwZGVzaWdufGVufDF8fHx8MTc3NDYxODQ3Nnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 bg-[#10b981]/20 border border-[#10b981]/50 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-[#10b981]" />
              <span className="text-[#10b981] text-sm font-semibold">Custom Design Tools Available</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Design Your
              <br />
              <span className="text-[#10b981]">Perfect Tee</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Premium custom t-shirts crafted for the modern generation. Express yourself with our design builder.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/custom-builder"
                className="bg-[#10b981] text-black px-8 py-4 rounded-lg font-semibold flex items-center space-x-2 hover:bg-[#0d9668] transition-all duration-300 hover:scale-105 shadow-lg shadow-[#10b981]/50"
              >
                <span>Start Designing</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/products"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-all duration-300"
              >
                Shop Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-[#0a0a0a] border-y border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4"
            >
              <div className="bg-[#10b981]/10 p-4 rounded-lg">
                <Truck className="w-8 h-8 text-[#10b981]" />
              </div>
              <div>
                <h3 className="text-white font-semibold">Free Shipping</h3>
                <p className="text-gray-400 text-sm">On orders over $50</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-center space-x-4"
            >
              <div className="bg-[#10b981]/10 p-4 rounded-lg">
                <Shield className="w-8 h-8 text-[#10b981]" />
              </div>
              <div>
                <h3 className="text-white font-semibold">Premium Quality</h3>
                <p className="text-gray-400 text-sm">100% satisfaction guaranteed</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-4"
            >
              <div className="bg-[#10b981]/10 p-4 rounded-lg">
                <Zap className="w-8 h-8 text-[#10b981]" />
              </div>
              <div>
                <h3 className="text-white font-semibold">Fast Production</h3>
                <p className="text-gray-400 text-sm">Ships within 2-3 days</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Featured Products</h2>
              <p className="text-gray-400">Handpicked bestsellers just for you</p>
            </div>
            <Link
              to="/products"
              className="hidden md:flex items-center space-x-2 text-[#10b981] hover:text-[#0d9668] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/products"
              className="inline-flex items-center space-x-2 text-[#10b981] hover:text-[#0d9668] transition-colors"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Shop by Category</h2>
            <p className="text-gray-400">Find your perfect style</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative aspect-square rounded-lg overflow-hidden cursor-pointer group"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                  <h3 className="text-white text-xl font-bold">{category.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#10b981] to-[#059669] rounded-2xl p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Create Your Own Design
            </h2>
            <p className="text-black/80 text-lg mb-8 max-w-2xl mx-auto">
              Use our powerful design builder to create unique t-shirts that express your personality
            </p>
            <Link
              to="/custom-builder"
              className="inline-flex items-center space-x-2 bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-all duration-300"
            >
              <span>Try Design Builder</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
