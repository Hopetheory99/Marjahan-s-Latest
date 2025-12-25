import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Star,
  ShieldCheck,
  Truck,
  Sparkles,
  MessageSquare,
  Facebook,
  Instagram,
  ExternalLink,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import GoldDust from '../components/GoldDust';

const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const facebookSpotlight = PRODUCTS.slice(4, 8);
  const facebookUrl = 'https://www.facebook.com/Marjahans2025/';

  return (
    <div className="bg-black">
      {/* Cinematic Split Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 3, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&q=80&w=2000"
            alt="Bengali Wedding Heritage"
            className="w-full h-full object-cover grayscale-[50%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
        </motion.div>

        {/* Dynamic Falling Gold Layer */}
        <GoldDust count={100} speed="slow" intensity="rich" className="z-10" />

        <div className="relative z-20 text-center px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.5 }}
            className="space-y-10"
          >
            <div className="flex items-center justify-center space-x-6">
              <span className="h-px w-16 bg-gold/50"></span>
              <span className="text-gold text-[10px] font-black uppercase tracking-[1em]">
                Est. 1994 &bull; Dhaka
              </span>
              <span className="h-px w-16 bg-gold/50"></span>
            </div>

            <h1 className="text-8xl md:text-[12rem] font-serif font-bold text-white leading-[0.8] tracking-tighter">
              Timeless <br />
              <span className="gold-text-gradient italic font-light drop-shadow-[0_20px_50px_rgba(212,175,55,0.4)]">
                Heritage
              </span>
            </h1>

            <p className="text-white/50 font-serif italic text-2xl md:text-3xl max-w-3xl mx-auto font-light leading-relaxed">
              Where luxury meets affordability. Crafting the dreams of Dhaka's
              royalty for three decades.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-10 pt-16">
              <Link
                to="/shop"
                className="px-16 py-6 bg-gold text-black font-black text-[12px] uppercase tracking-[0.4em] hover:bg-white transition-all shadow-[0_0_60px_rgba(212,175,55,0.4)] group overflow-hidden relative"
              >
                <span className="relative z-10">Enter The Collection</span>
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.5 }}
                />
              </Link>
              <Link
                to="/bespoke"
                className="px-16 py-6 border border-gold/40 text-gold text-[12px] font-black uppercase tracking-[0.4em] hover:bg-gold hover:text-black transition-all group flex items-center gap-3"
              >
                <Sparkles
                  size={16}
                  className="group-hover:rotate-12 transition-transform"
                />
                Bespoke AI
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Social Vertical Bar */}
        <div className="absolute left-12 bottom-12 hidden lg:flex flex-col space-y-8 z-20">
          <a
            href={facebookUrl}
            target="_blank"
            className="text-gold/40 hover:text-gold transition-colors"
            rel="noreferrer"
          >
            <Facebook size={20} />
          </a>
          <a
            href="#"
            className="text-gold/40 hover:text-gold transition-colors"
          >
            <Instagram size={20} />
          </a>
          <div className="h-24 w-px bg-gold/20 mx-auto"></div>
        </div>
      </section>

      {/* Signature Grid */}
      <section className="py-64 px-6 lg:px-12 relative overflow-hidden bg-[#050505]">
        <GoldDust count={40} speed="slow" className="opacity-20" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
            <div className="space-y-6">
              <span className="text-gold font-black text-xs tracking-[0.6em] uppercase">
                Private Vault
              </span>
              <h2 className="text-7xl md:text-9xl font-serif font-bold text-white tracking-tighter">
                The Icons
              </h2>
            </div>
            <Link
              to="/shop"
              className="group flex items-center space-x-6 text-gold text-[10px] font-black uppercase tracking-[0.5em] border-b border-gold/20 pb-2 hover:border-gold transition-all"
            >
              <span>View Full Archive</span>
              <ArrowRight
                size={20}
                className="group-hover:translate-x-3 transition-transform"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
            {featuredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2, duration: 1.2 }}
                viewport={{ once: true }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facebook Spotlight Section */}
      <section className="py-48 bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col items-center text-center mb-32 space-y-6">
            <Facebook className="text-gold" size={40} />
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-tight">
              Facebook{' '}
              <span className="gold-text-gradient italic">Spotlight</span>
            </h2>
            <p className="text-white/40 max-w-2xl mx-auto italic">
              Synced with our @Marjahans2025 Flagship. Discover the latest
              arrivals as they land in Dhaka.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-1">
            {facebookSpotlight.map((product, idx) => (
              <motion.a
                key={product.id}
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative aspect-square overflow-hidden bg-onyx-900 border border-white/5"
              >
                <img
                  src={product.images[0]}
                  className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-125 group-hover:rotate-3"
                  alt={product.name}
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-gold text-[10px] font-black uppercase tracking-[0.3em] mb-2">
                    Marjahans 2025
                  </span>
                  <p className="text-white font-serif text-sm font-bold mb-4">
                    {product.name}
                  </p>
                  <ExternalLink className="text-gold" size={16} />
                </div>
              </motion.a>
            ))}
          </div>

          <div className="mt-20 text-center">
            <a
              href={facebookUrl}
              target="_blank"
              className="inline-flex items-center space-x-4 px-12 py-5 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all group"
              rel="noreferrer"
            >
              <span className="text-[10px] font-black uppercase tracking-widest">
                Follow Our Journey
              </span>
              <Facebook
                size={18}
                className="group-hover:scale-110 transition-transform"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Artisan Showcase */}
      <section className="py-64 bg-black relative overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-40 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-16 relative z-10"
          >
            <div className="space-y-6">
              <span className="text-gold font-black uppercase tracking-[0.6em] text-xs">
                Our Legacy
              </span>
              <h2 className="text-7xl md:text-8xl font-serif font-bold text-white leading-[0.9]">
                Dhaka’s <br />
                <span className="gold-text-gradient italic font-light">
                  Last Masters
                </span>
              </h2>
            </div>
            <p className="text-3xl text-white/40 font-light leading-relaxed italic border-l-2 border-gold/40 pl-12">
              "Every gram of gold at Marjahan’s carries the heartbeat of Dhaka.
              We don't just sell jewelry; we preserve the artisan's breath."
            </p>
            <div className="grid grid-cols-2 gap-16 pt-8">
              <div>
                <div className="text-7xl font-serif font-bold text-gold mb-3">
                  22K
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20">
                  Hallmarked Purity
                </p>
              </div>
              <div>
                <div className="text-7xl font-serif font-bold text-gold mb-3">
                  15k+
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20">
                  Legacy Brides
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[80px] overflow-hidden gold-border p-3">
              <img
                src="https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&q=80&w=1000"
                alt="Master Artisan"
                className="w-full h-full object-cover grayscale-[40%] hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            <div className="absolute -bottom-16 -left-16 glass-noir p-12 rounded-full shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-gold/30">
              <Star className="text-gold mb-3 mx-auto" size={40} />
              <span className="block text-center text-white font-serif italic text-2xl">
                Certified Craft
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-48 bg-black">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-32">
          {[
            {
              icon: Truck,
              title: 'Royal Shipping',
              desc: '24h Express courier within Dhaka. Insured and white-glove delivery.',
            },
            {
              icon: ShieldCheck,
              title: 'Vault Assurance',
              desc: 'Every piece comes with a certificate of hallmarked authenticity.',
            },
            {
              icon: MessageSquare,
              title: 'Bespoke Concierge',
              desc: 'Private appointments available for custom wedding dreams.',
            },
          ].map((feat, i) => (
            <div key={i} className="text-center space-y-10 group">
              <div className="w-24 h-24 bg-white/5 rounded-[40px] flex items-center justify-center mx-auto transition-all duration-700 group-hover:bg-gold group-hover:text-black text-gold shadow-2xl">
                <feat.icon size={40} />
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-serif font-bold text-white tracking-tight">
                  {feat.title}
                </h3>
                <p className="text-[11px] text-white/30 uppercase tracking-[0.4em] font-medium leading-loose max-w-xs mx-auto">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
