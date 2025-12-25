import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Star,
  Shield,
  Truck,
  Loader2,
  Sparkles,
  ZoomIn,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PRODUCTS } from '../constants';
import { useCart } from '../contexts/CartContext';
import { getAIRecommendations } from '../services/geminiService';
import ProductCard from '../components/ProductCard';
import GoldDust from '../components/GoldDust';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { addToCart, formatPrice } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loadingRecs, setLoadingRecs] = useState(false);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({
    display: 'none',
  });
  const imageRef = useRef<HTMLDivElement>(null);

  const product = useMemo(() => PRODUCTS.find((p) => p.id === id), [id]);

  useEffect(() => {
    if (product) {
      const fetchRecs = async () => {
        const cacheKey = `recs_v3_${product.category}`;
        const cached = sessionStorage.getItem(cacheKey);

        if (cached) {
          setRecommendations(JSON.parse(cached));
          return;
        }

        setLoadingRecs(true);
        try {
          const recs = await getAIRecommendations(
            [product.category],
            [product]
          );
          setRecommendations(recs);
          sessionStorage.setItem(cacheKey, JSON.stringify(recs));
        } finally {
          setLoadingRecs(false);
        }
      };

      fetchRecs();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [id, product]);

  const recommendedItems = useMemo(() => {
    if (!product) return [];
    const items = recommendations
      .map((rec) => PRODUCTS.find((p) => p.id === rec.productId))
      .filter((p) => p !== undefined && p.id !== product.id) as any[];

    return items.length > 0
      ? items
      : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  }, [recommendations, product]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imageRef.current) return;
    const { left, top, width, height } =
      imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${product?.images[0]})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '250%',
    });
  };

  const handleMouseLeave = () => setZoomStyle({ display: 'none' });

  if (!product) {
    return (
      <div className="min-h-screen bg-onyx-950 flex flex-col items-center justify-center space-y-4">
        <h2 className="text-3xl font-serif text-white font-bold">
          Artifact Not Found
        </h2>
        <Link to="/shop" className="text-gold font-bold underline">
          Return to Archives
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-onyx-950 min-h-screen text-white relative">
      <GoldDust count={40} className="opacity-20" intensity="rich" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-48 space-y-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div
              ref={imageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="aspect-[4/5] rounded-[3rem] overflow-hidden bg-white/5 border border-white/10 shadow-2xl relative cursor-crosshair group"
            >
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx-950/40 to-transparent pointer-events-none" />

              {/* Zoom Overlay */}
              <div
                className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-300"
                style={zoomStyle}
              />

              <div className="absolute bottom-8 right-8 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <ZoomIn className="text-gold" size={20} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <span className="text-gold font-black tracking-[0.4em] text-[10px] uppercase">
                {product.category}
              </span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center space-x-8">
                <div
                  className="flex items-center space-x-1.5"
                  aria-label={`Rating: ${product.rating} stars`}
                >
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < Math.floor(product.rating)
                            ? 'text-gold fill-current'
                            : 'text-white/10'
                        }
                      />
                    ))}
                </div>
              </div>
            </div>

            <div className="text-5xl font-serif font-bold text-white tracking-widest">
              {formatPrice(product.price, product.priceBDT)}
            </div>

            <p className="text-gray-400 leading-relaxed text-lg font-light italic border-l-2 border-gold/30 pl-8">
              "{product.description}"
            </p>

            <div className="space-y-8 pt-8 border-t border-white/10">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="flex items-center glass-dark rounded-2xl p-1 border-white/10">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-14 h-14 flex items-center justify-center hover:bg-white/5 transition-all text-xl font-medium"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="w-14 h-14 flex items-center justify-center font-black text-gold text-lg">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      setQuantity(Math.min(product.stock, quantity + 1))
                    }
                    className="w-14 h-14 flex items-center justify-center hover:bg-white/5 transition-all text-xl font-medium"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 w-full sm:w-auto py-5 bg-gold text-onyx-950 font-black rounded-2xl flex items-center justify-center space-x-3 hover:bg-white transition-all shadow-xl active:scale-95 uppercase tracking-[0.2em] text-[10px]"
                >
                  <ShoppingBag size={18} />
                  <span>Reserve Piece</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-6">
              <div className="flex items-center space-x-5 p-6 rounded-3xl glass-dark">
                <Truck size={20} className="text-gold" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-white/60">
                    Express Shipping
                  </span>
                  <span className="text-[11px] text-white/30 italic">
                    24h Priority
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-5 p-6 rounded-3xl glass-dark">
                <Shield size={20} className="text-gold" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-white/60">
                    Certified
                  </span>
                  <span className="text-[11px] text-white/30 italic">
                    22K Hallmarked
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <section className="pt-32 border-t border-white/5">
          <div className="flex flex-col items-center mb-20 space-y-6">
            <span className="px-5 py-2 glass-dark text-gold rounded-full text-[10px] font-black uppercase tracking-[0.4em]">
              Bespoke Vault
            </span>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white text-center">
              Curated For{' '}
              <span className="gold-text-gradient italic">Your Legacy</span>
            </h2>
          </div>

          {loadingRecs ? (
            <div className="flex flex-col items-center justify-center py-32 space-y-8">
              <Loader2 className="animate-spin text-gold" size={48} />
              <p className="text-gray-500 italic tracking-[0.3em] font-black text-[10px] uppercase">
                Consulting Royal Archives...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {recommendedItems.map((item, idx) => (
                <div key={item.id} className="relative">
                  <ProductCard product={item} />
                  {recommendations.find((r) => r.productId === item.id) && (
                    <div className="absolute -top-4 left-6 right-6 bg-gold text-onyx-950 text-[9px] font-black px-5 py-3 text-center rounded-full z-20 shadow-2xl uppercase">
                      {
                        recommendations.find((r) => r.productId === item.id)
                          ?.reason
                      }
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;
