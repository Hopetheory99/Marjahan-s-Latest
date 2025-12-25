import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  Menu,
  X,
  Heart,
  Sparkles,
  User,
  TrendingUp,
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const { totalItems, wishlist } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const handleScroll = useCallback(() => {
    const isScrolled = window.scrollY > 20;
    if (isScrolled !== scrolled) setScrolled(isScrolled);
  }, [scrolled]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => setIsOpen(false), [location]);

  return (
    <>
      <div className="fixed top-0 w-full z-[110] gold-ticker-wrap">
        <div className="gold-ticker py-2">
          <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gold flex items-center gap-12">
            <span className="flex items-center gap-3">
              <TrendingUp size={12} className="animate-pulse" />
              Live Gold Rate (Dhaka Market): 22K Hallmarked — ৳114,240 / bhori
            </span>
            <span className="opacity-40">•</span>
            <span>
              Marjahan Heritage Signature Series now available for bespoke
              reservations
            </span>
            <span className="opacity-40">•</span>
            <span>Est. 1994 — Dhaka’s most trusted artisans</span>
            <span className="opacity-40">•</span>
            <span className="flex items-center gap-3">
              <Sparkles size={12} />
              Free Insured Delivery within Dhaka Metro
            </span>
          </span>
        </div>
      </div>

      <nav
        className={`fixed top-8 w-full z-[100] transition-all duration-700 ${
          scrolled
            ? 'bg-black/90 backdrop-blur-xl py-4 border-b border-gold/10'
            : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          <button
            onClick={() => setIsOpen(true)}
            className="lg:hidden text-white/70 hover:text-gold transition-colors"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>

          <Link
            to="/"
            className="flex flex-col items-center group"
            aria-label="Marjahan's Home"
          >
            <span className="font-serif text-2xl lg:text-3xl font-bold tracking-[0.3em] text-white group-hover:text-gold transition-colors duration-500 uppercase">
              Marjahan<span className="text-gold">'</span>s
            </span>
            <span className="text-[8px] font-black uppercase tracking-[0.6em] text-gold/60 -mt-1 opacity-0 group-hover:opacity-100 transition-all duration-700">
              Heritage Jewelry
            </span>
          </Link>

          <div className="hidden lg:flex items-center space-x-12">
            {['Shop', 'Story', 'Bespoke'].map((item) => (
              <Link
                key={item}
                to={item === 'Bespoke' ? '/bespoke' : `/${item.toLowerCase()}`}
                className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50 hover:text-gold transition-all duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-6 lg:space-x-8">
            <Link
              to="/wishlist"
              className="relative text-white/70 hover:text-gold transition-colors"
              aria-label={`Wishlist (${wishlist.length} items)`}
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold rounded-full shadow-[0_0_8px_rgba(212,175,55,1)]"></span>
              )}
            </Link>
            <Link
              to="/cart"
              className="relative text-white/70 hover:text-gold transition-colors"
              aria-label={`Shopping cart (${totalItems} items)`}
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-black text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            <Link
              to="/profile"
              className="hidden sm:block text-white/70 hover:text-gold transition-colors"
              aria-label="User profile"
            >
              <User size={20} />
            </Link>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 bg-black z-[200] flex flex-col p-12"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="self-end text-white/40 hover:text-gold mb-12"
                aria-label="Close menu"
              >
                <X size={32} />
              </button>
              <div className="flex flex-col space-y-12">
                {[
                  'Shop',
                  'Story',
                  'Bespoke',
                  'Wishlist',
                  'Cart',
                  'Profile',
                ].map((item, i) => (
                  <Link
                    key={item}
                    to={`/${item.toLowerCase() === 'bespoke' ? 'bespoke' : item.toLowerCase()}`}
                    className="font-serif text-5xl text-white hover:text-gold transition-all"
                  >
                    <motion.span
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      {item}
                    </motion.span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
