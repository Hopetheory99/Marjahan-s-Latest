import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

const Wishlist: React.FC = () => {
  const { wishlist } = useCart();
  const wishlistedItems = PRODUCTS.filter((p) => wishlist.includes(p.id));

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-6">
        <div className="flex justify-center">
          <div className="p-8 bg-red-50 rounded-full">
            <Heart size={64} className="text-red-200" />
          </div>
        </div>
        <h2 className="text-4xl font-serif font-bold text-emerald-900">
          Your Wishlist is Empty
        </h2>
        <p className="text-gray-500 max-w-sm mx-auto italic font-light">
          Start building your collection of heritage pieces today.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center space-x-2 text-gold font-bold group"
        >
          <span>Go to Collections</span>
          <ArrowRight
            size={20}
            className="group-hover:translate-x-1 transition-transform"
          />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="space-y-2">
        <h1 className="text-4xl font-serif font-bold text-emerald-900">
          Your Curated Treasures
        </h1>
        <p className="text-gray-400 italic">
          {wishlist.length} pieces saved to your wishlist
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {wishlistedItems.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
