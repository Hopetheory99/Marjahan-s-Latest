import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Share2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, formatPrice, toggleWishlist, isInWishlist } = useCart();
  const isWishlisted = isInWishlist(product.id);

  const shareProduct = (e: React.MouseEvent) => {
    e.preventDefault();
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out this heritage piece from Marjahan's: ${product.name}`,
        url: window.location.origin + `/product/${product.id}`,
      });
    }
  };

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative bg-onyx-950 overflow-hidden border border-white/5 flex flex-col transition-all duration-500 hover:border-gold/40 hover:shadow-[0_20px_60px_rgba(212,175,55,0.15)]"
    >
      {/* Heritage Tag */}
      {product.isFeatured && (
        <div className="absolute top-5 left-5 z-20">
          <span className="bg-gold text-black text-[9px] font-black px-4 py-1.5 uppercase tracking-[0.3em] shadow-2xl flex items-center gap-2">
            <Star size={10} fill="currentColor" />
            Signature
          </span>
        </div>
      )}

      {/* Actions Overlay */}
      <div className="absolute top-5 right-5 z-20 flex flex-col gap-3 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className={`p-3 rounded-full backdrop-blur-xl border transition-all ${
            isWishlisted
              ? 'bg-red-500 border-red-500 text-white shadow-lg shadow-red-500/20'
              : 'bg-black/40 border-white/10 text-white/60 hover:text-gold hover:border-gold'
          }`}
        >
          <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
        <button
          onClick={shareProduct}
          className="p-3 rounded-full backdrop-blur-xl border bg-black/40 border-white/10 text-white/60 hover:text-gold hover:border-gold transition-all"
        >
          <Share2 size={16} />
        </button>
      </div>

      {/* Media with Glaze Effect */}
      <Link
        to={`/product/${product.id}`}
        className="block relative aspect-[3/4] overflow-hidden"
      >
        <motion.img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-[2.5s] group-hover:scale-110 group-hover:rotate-1 grayscale-[20%] group-hover:grayscale-0"
        />
        {/* Luxury Glaze Layer */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        {/* Quick Reserve Trigger */}
        <div className="absolute inset-x-8 bottom-8 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="w-full py-4 bg-gold text-black text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white transition-all shadow-[0_20px_40px_rgba(0,0,0,0.5)] flex items-center justify-center gap-3"
          >
            <ShoppingBag size={14} />
            Reserve Piece
          </button>
        </div>
      </Link>

      {/* Detail Block */}
      <div className="p-10 space-y-6 flex-1 flex flex-col bg-[#080808]">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gold/50">
            {product.category}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-white/40">
              {product.rating}
            </span>
            <Star size={12} className="text-gold fill-gold" />
          </div>
        </div>

        <Link to={`/product/${product.id}`} className="block">
          <h3 className="font-serif text-2xl font-bold text-white group-hover:text-gold transition-colors duration-500 leading-snug">
            {product.name}
          </h3>
        </Link>

        <p className="text-[12px] text-white/30 font-light italic line-clamp-2 leading-relaxed h-12">
          {product.description}
        </p>

        <div className="pt-8 mt-auto border-t border-white/5 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-[9px] text-white/20 uppercase font-bold tracking-widest mb-1">
              Heritage Value
            </span>
            <span className="text-xl font-serif font-bold tracking-widest text-white group-hover:text-gold transition-colors">
              {formatPrice(product.price, product.priceBDT)}
            </span>
          </div>
          {/* Added missing ArrowRight icon to display heritage navigation intent */}
          <ArrowRight
            size={20}
            className="text-gold/20 group-hover:text-gold group-hover:translate-x-2 transition-all"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
