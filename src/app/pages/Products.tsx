import { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { mockProducts } from '../data/products';
import { SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

export const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('popular');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  const [selectedSize, setSelectedSize] = useState<string>('All');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['All', 'Men', 'Women', 'Oversized', 'Streetwear'];
  const sizes = ['All', 'S', 'M', 'L', 'XL', 'XXL'];

  // Filter and sort products
  const filteredProducts = mockProducts
    .filter(product => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
      if (selectedSize !== 'All' && !product.sizes.includes(selectedSize)) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'newest':
          return b.id.localeCompare(a.id);
        default: // popular
          return b.rating - a.rating;
      }
    });

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">All Products</h1>
          <p className="text-gray-400">Discover our entire collection</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}
          >
            <div className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626] sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white font-semibold">Filters</h2>
                <SlidersHorizontal className="w-5 h-5 text-[#10b981]" />
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="text-white font-semibold mb-3">Category</h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === category
                          ? 'bg-[#10b981] text-black font-semibold'
                          : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Filter */}
              <div className="mb-6">
                <h3 className="text-white font-semibold mb-3">Size</h3>
                <div className="grid grid-cols-3 gap-2">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-2 rounded-lg transition-colors ${
                        selectedSize === size
                          ? 'bg-[#10b981] text-black font-semibold'
                          : 'bg-[#1a1a1a] text-gray-400 hover:text-white border border-[#262626]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="text-white font-semibold mb-3">Price Range</h3>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full accent-[#10b981]"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">${priceRange[0]}</span>
                    <span className="text-[#10b981] font-semibold">${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedSize('All');
                  setPriceRange([0, 100]);
                  setSortBy('popular');
                }}
                className="w-full bg-[#1a1a1a] text-white px-4 py-2 rounded-lg hover:bg-[#262626] transition-colors border border-[#262626]"
              >
                Reset Filters
              </button>
            </div>
          </motion.aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <p className="text-gray-400">
                Showing <span className="text-white font-semibold">{filteredProducts.length}</span> products
              </p>

              <div className="flex items-center space-x-4 w-full sm:w-auto">
                {/* Mobile Filter Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center space-x-2 bg-[#1a1a1a] px-4 py-2 rounded-lg text-white border border-[#262626]"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Filters</span>
                </button>

                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#1a1a1a] text-white px-4 py-2 rounded-lg border border-[#262626] outline-none focus:border-[#10b981] flex-1 sm:flex-initial"
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg mb-4">No products found</p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedSize('All');
                    setPriceRange([0, 100]);
                  }}
                  className="text-[#10b981] hover:text-[#0d9668] transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
