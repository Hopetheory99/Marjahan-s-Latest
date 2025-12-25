import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Filter,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
  RotateCcw,
  Check,
  ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import GoldDust from '../components/GoldDust';

const MATERIALS = ['All', '22K Gold', 'Rubies', 'Emeralds', 'Polki Diamonds'];

const Shop: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialSearch = searchParams.get('search') || '';
  const initialCat = searchParams.get('cat') || 'All';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [selectedMaterial, setSelectedMaterial] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(2000);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high'>(
    'featured'
  );
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesMaterial =
        selectedMaterial === 'All' ||
        product.material.toLowerCase().includes(selectedMaterial.toLowerCase());
      const matchesPrice = product.price <= priceRange;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return (
        matchesCategory && matchesMaterial && matchesPrice && matchesSearch
      );
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'featured')
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      return 0;
    });
  }, [selectedCategory, selectedMaterial, priceRange, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedMaterial('All');
    setPriceRange(2000);
    setSearchQuery('');
    setSortBy('featured');
  };

  const activeFilterCount = [
    selectedCategory !== 'All',
    selectedMaterial !== 'All',
    priceRange < 2000,
    searchQuery !== '',
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-black text-white relative pt-20">
      <GoldDust count={50} className="opacity-15" intensity="subtle" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 space-y-16 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6"
        >
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="h-px w-8 bg-gold/40"></div>
            <Sparkles className="text-gold" size={16} />
            <div className="h-px w-8 bg-gold/40"></div>
          </div>
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white tracking-tight">
            The <span className="italic gold-text-gradient">Archives</span>
          </h1>
          <p className="text-white/30 max-w-xl mx-auto italic font-light text-lg">
            Curated heritage pieces from our master collection. Each artifact
            tells a story of Dhaka's soul.
          </p>
        </motion.div>

        {/* Dynamic Navigation & Search Bar */}
        <div className="sticky top-32 z-40 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full group">
              <Search
                className="absolute left-6 top-1/2 -translate-y-1/2 text-gold/50 group-focus-within:text-gold transition-colors"
                size={18}
              />
              <input
                type="text"
                placeholder="What treasure are you seeking?"
                className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/10 rounded-3xl focus:ring-2 focus:ring-gold/20 focus:border-gold/40 text-white text-sm transition-all focus:bg-white/10 outline-none placeholder:text-white/20 backdrop-blur-md"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <button
              onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
              className={`flex items-center gap-3 px-8 py-5 rounded-3xl border transition-all backdrop-blur-md whitespace-nowrap ${
                isFilterPanelOpen || activeFilterCount > 0
                  ? 'bg-gold text-black border-gold shadow-[0_0_20px_rgba(212,175,55,0.3)]'
                  : 'bg-white/5 border-white/10 text-white hover:border-gold/50'
              }`}
            >
              <Filter size={18} />
              <span className="text-[10px] font-black uppercase tracking-widest">
                {isFilterPanelOpen ? 'Close Vault Filters' : 'Vault Filters'}
              </span>
              {activeFilterCount > 0 && (
                <span className="ml-2 w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-[8px]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="flex items-center space-x-3 bg-white/5 px-6 py-5 rounded-3xl border border-white/10 backdrop-blur-md">
              <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent border-none text-[10px] font-black uppercase tracking-[0.2em] focus:ring-0 cursor-pointer text-gold outline-none"
              >
                <option value="featured">Vault Favorites</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Expanded Filter Panel */}
          <AnimatePresence>
            {isFilterPanelOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -20 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="glass-dark p-10 rounded-[2.5rem] border border-gold/20 shadow-2xl space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    {/* Categories Section */}
                    <div className="space-y-6">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold/60 border-b border-gold/10 pb-3">
                        By Category
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-5 py-2.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all border ${
                              selectedCategory === cat
                                ? 'bg-gold text-black border-gold'
                                : 'bg-white/5 text-white/40 border-white/5 hover:border-gold/30 hover:text-white'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Materials Section */}
                    <div className="space-y-6">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold/60 border-b border-gold/10 pb-3">
                        By Material
                      </h4>
                      <div className="grid grid-cols-2 gap-3">
                        {MATERIALS.map((mat) => (
                          <button
                            key={mat}
                            onClick={() => setSelectedMaterial(mat)}
                            className={`flex items-center justify-between px-5 py-3 rounded-xl text-[9px] font-bold uppercase tracking-wider transition-all border ${
                              selectedMaterial === mat
                                ? 'bg-gold/10 text-gold border-gold/30'
                                : 'bg-white/5 text-white/40 border-white/5 hover:border-gold/30'
                            }`}
                          >
                            <span>{mat}</span>
                            {selectedMaterial === mat && <Check size={12} />}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Investment Section */}
                    <div className="space-y-6">
                      <div className="flex justify-between items-center border-b border-gold/10 pb-3">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold/60">
                          By Investment
                        </h4>
                        <span className="text-[11px] font-black text-gold tracking-widest uppercase">
                          Up to ${priceRange}
                        </span>
                      </div>
                      <div className="pt-4 space-y-6">
                        <div className="relative h-2 w-full bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className="absolute inset-y-0 left-0 bg-gold"
                            style={{ width: `${(priceRange / 2000) * 100}%` }}
                          />
                          <input
                            type="range"
                            min="100"
                            max="2000"
                            step="50"
                            value={priceRange}
                            onChange={(e) =>
                              setPriceRange(parseInt(e.target.value))
                            }
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                        </div>
                        <div className="flex justify-between text-[8px] font-black text-white/20 uppercase tracking-widest">
                          <span>$100</span>
                          <span>$500</span>
                          <span>$1000</span>
                          <span>$1500</span>
                          <span>$2000+</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-8 border-t border-white/5">
                    <p className="text-[10px] text-white/30 italic">
                      Refining {filteredProducts.length} artifacts from the
                      vault...
                    </p>
                    <button
                      onClick={resetFilters}
                      className="flex items-center gap-2 text-[9px] font-black text-gold uppercase tracking-[0.2em] hover:text-white transition-colors"
                    >
                      <RotateCcw size={14} />
                      Reset Filters
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results Grid */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12"
              >
                {filteredProducts.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.05,
                      type: 'spring',
                      stiffness: 100,
                      damping: 15,
                    }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-40 glass-dark rounded-[3rem] border-2 border-dashed border-white/5"
              >
                <div className="mb-6 opacity-20 flex justify-center">
                  <Search size={64} className="text-gold" />
                </div>
                <h3 className="text-3xl font-serif text-white/50 mb-4 italic">
                  The archive is silent
                </h3>
                <p className="text-gray-500 text-sm tracking-widest uppercase">
                  No artifacts match your current criteria.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-12 text-[10px] font-black text-gold border-b border-gold/40 pb-1 hover:border-gold transition-all uppercase tracking-widest"
                >
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Shop;
