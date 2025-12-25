import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Package,
  Heart,
  Settings,
  LogOut,
  ChevronRight,
  ShoppingBag,
  Clock,
  ShieldCheck,
  Mail,
  Edit3,
  Save,
  BrainCircuit,
  Sparkles,
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import GoldDust from '../components/GoldDust';

const Profile: React.FC = () => {
  const { wishlist, formatPrice } = useCart();
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: 'Guest Collector',
    email: 'guest@heritage.com',
    memberSince: 'October 2024',
  });

  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    // Load user data
    const savedUser = localStorage.getItem('marjahan_user_profile');
    if (savedUser) {
      setUserData(JSON.parse(savedUser));
    }

    // Load orders
    const savedOrders = localStorage.getItem('marjahan_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  const saveProfile = () => {
    localStorage.setItem('marjahan_user_profile', JSON.stringify(userData));
    setIsEditing(false);
  };

  const wishlistedItems = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-24 relative overflow-hidden">
      <GoldDust count={40} speed="slow" className="opacity-15" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          {/* Sidebar / Profile Card */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-4 space-y-8"
          >
            <div className="glass-noir gold-border rounded-[3rem] p-10 text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-30"></div>

              <div className="relative mb-8 inline-block">
                <div className="w-32 h-32 rounded-full border-2 border-gold/30 p-2 mx-auto transition-transform duration-700 group-hover:rotate-12">
                  <div className="w-full h-full rounded-full bg-gold/10 flex items-center justify-center overflow-hidden">
                    <User size={48} className="text-gold" />
                  </div>
                </div>
                <div
                  className="absolute -bottom-2 -right-2 bg-gold text-black p-2 rounded-xl shadow-lg cursor-pointer hover:scale-110 transition-transform"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  <Edit3 size={14} />
                </div>
              </div>

              <div className="space-y-4">
                <AnimatePresence mode="wait">
                  {isEditing ? (
                    <motion.div
                      key="editing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <input
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-center text-white focus:border-gold outline-none"
                        value={userData.name}
                        onChange={(e) =>
                          setUserData({ ...userData, name: e.target.value })
                        }
                      />
                      <input
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-center text-white focus:border-gold outline-none"
                        value={userData.email}
                        onChange={(e) =>
                          setUserData({ ...userData, email: e.target.value })
                        }
                      />
                      <button
                        onClick={saveProfile}
                        className="w-full bg-gold text-black font-black uppercase tracking-widest text-[10px] py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-white transition-colors"
                      >
                        <Save size={14} /> Save Profile
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="viewing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-2"
                    >
                      <h2 className="text-3xl font-serif font-bold gold-text-gradient">
                        {userData.name}
                      </h2>
                      <p className="text-white/40 text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-2">
                        <Mail size={12} /> {userData.email}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-6 border-t border-white/5 flex items-center justify-center gap-6">
                  <div className="text-center">
                    <div className="text-xl font-serif font-bold text-gold">
                      {orders.length}
                    </div>
                    <div className="text-[8px] font-black uppercase text-white/30 tracking-widest">
                      Orders
                    </div>
                  </div>
                  <div className="w-px h-8 bg-white/10"></div>
                  <div className="text-center">
                    <div className="text-xl font-serif font-bold text-gold">
                      {wishlist.length}
                    </div>
                    <div className="text-[8px] font-black uppercase text-white/30 tracking-widest">
                      Wishlist
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Manager Access Widget */}
            <Link to="/agent-manager" className="block">
              <div className="glass-noir rounded-[2.5rem] p-8 border border-gold/20 hover:border-gold/60 transition-all group overflow-hidden relative">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-colors" />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-3">
                    <BrainCircuit
                      className="text-gold animate-pulse"
                      size={18}
                    />
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gold/80">
                      Authorized Access Only
                    </span>
                  </div>
                  <h4 className="text-xl font-serif font-bold">
                    AI Agent Manager
                  </h4>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest leading-relaxed">
                    Deploy neural overrides and view anti-gravity store reports.
                  </p>
                  <div className="flex items-center gap-2 text-gold text-[9px] font-black uppercase tracking-widest pt-2">
                    Open Vault <ChevronRight size={12} />
                  </div>
                </div>
              </div>
            </Link>

            <div className="glass-dark rounded-[2rem] p-4 border border-white/5 space-y-2">
              <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all text-white/60 hover:text-gold group">
                <div className="flex items-center gap-4">
                  <Settings size={18} />
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    Security Vault
                  </span>
                </div>
                <ChevronRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                />
              </button>
              <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-red-500/10 transition-all text-white/60 hover:text-red-500 group">
                <div className="flex items-center gap-4">
                  <LogOut size={18} />
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    Exit Archive
                  </span>
                </div>
              </button>
            </div>
          </motion.div>

          {/* Main Content Area */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-8 space-y-16"
          >
            {/* Orders Section */}
            <section className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Package className="text-gold" size={24} />
                  <h3 className="text-2xl font-serif font-bold">
                    Acquisition History
                  </h3>
                </div>
                <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">
                  Chronological
                </span>
              </div>

              {orders.length === 0 ? (
                <div className="glass-dark rounded-[2.5rem] p-16 text-center border border-dashed border-white/10">
                  <Clock size={40} className="text-white/10 mx-auto mb-6" />
                  <p className="text-white/30 font-serif italic text-lg mb-6">
                    Your acquisition archive is currently empty.
                  </p>
                  <Link
                    to="/shop"
                    className="text-gold text-[10px] font-black uppercase tracking-widest border-b border-gold/40 hover:border-gold pb-1 transition-all"
                  >
                    Start Your Collection
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order: any) => (
                    <div
                      key={order.id}
                      className="glass-dark rounded-3xl p-6 border border-white/5 hover:border-gold/20 transition-all group"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-gold border border-gold/10">
                            <ShoppingBag size={24} />
                          </div>
                          <div>
                            <div className="text-xs font-black uppercase tracking-widest text-white/30 mb-1">
                              Order {order.id}
                            </div>
                            <div className="text-sm font-bold text-white mb-1">
                              {order.date}
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-green-500 font-bold uppercase tracking-tighter">
                              <ShieldCheck size={12} /> Delivered
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-serif font-bold text-gold mb-1">
                            {order.totalDisplay}
                          </div>
                          <div className="text-[10px] text-white/20 uppercase font-black tracking-widest">
                            {order.itemCount} Items
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Wishlist Section */}
            <section className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Heart className="text-gold" size={24} />
                  <h3 className="text-2xl font-serif font-bold">
                    Curated Desires
                  </h3>
                </div>
                <Link
                  to="/wishlist"
                  className="text-[10px] font-black text-gold uppercase tracking-[0.3em] hover:opacity-70 transition-opacity"
                >
                  View Full Gallery
                </Link>
              </div>

              {wishlistedItems.length === 0 ? (
                <div className="glass-dark rounded-[2.5rem] p-16 text-center border border-dashed border-white/10">
                  <Heart size={40} className="text-white/10 mx-auto mb-6" />
                  <p className="text-white/30 font-serif italic text-lg mb-6">
                    No pieces have been marked for your future vault.
                  </p>
                  <Link
                    to="/shop"
                    className="text-gold text-[10px] font-black uppercase tracking-widest border-b border-gold/40 hover:border-gold pb-1 transition-all"
                  >
                    Browse Heritage
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {wishlistedItems.slice(0, 2).map((item) => (
                    <ProductCard key={item.id} product={item} />
                  ))}
                </div>
              )}
            </section>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
