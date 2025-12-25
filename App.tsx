
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import BespokeConsultant from './pages/BespokeConsultant';
import Story from './pages/Story';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import AgentManager from './pages/AgentManager';
import { CartProvider } from './contexts/CartContext';
import GoldDust from './components/GoldDust';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const OrderSuccess = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="relative max-w-2xl mx-auto px-6 py-32 text-center space-y-10 overflow-hidden min-h-[60vh] flex flex-col justify-center"
  >
    <GoldDust count={80} intensity="rich" />
    <div className="w-24 h-24 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_50px_rgba(212,175,55,0.4)] border border-gold/40 relative z-10">
      <CheckCircle size={48} />
    </div>
    <div className="space-y-4 relative z-10">
      <h1 className="text-5xl font-serif font-bold text-white">An Elegant Choice</h1>
      <p className="text-gray-400 italic text-lg font-light leading-relaxed">
        Your handcrafted heritage pieces are being carefully prepared for their journey to you. A confirmation email has been sent to your inbox.
      </p>
    </div>
    <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 max-w-sm mx-auto relative z-10 shadow-[0_0_30px_rgba(0,0,0,1)]">
       <span className="block text-[10px] font-bold text-gold/50 uppercase tracking-widest mb-1">Reservation ID</span>
       <span className="text-gold font-serif font-bold text-xl">#MJH-992183</span>
    </div>
    <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center relative z-10">
      <Link to="/profile" className="px-10 py-4 bg-gold text-onyx-950 font-black rounded-xl hover:bg-white transition-all shadow-xl shadow-gold/20 text-[10px] uppercase tracking-widest">
        View My Orders
      </Link>
      <Link to="/" className="px-10 py-4 border-2 border-gold/30 text-gold font-bold rounded-xl hover:bg-white/5 transition-all flex items-center justify-center text-[10px] uppercase tracking-widest">
        <ArrowLeft size={18} className="mr-2" /> Return Home
      </Link>
    </div>
  </motion.div>
);

const App: React.FC = () => {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-black relative selection:bg-gold selection:text-black">
          {/* Global Deluxe Atmosphere Layer - Behind everything */}
          <div className="fixed inset-0 pointer-events-none z-0">
             <GoldDust count={40} intensity="subtle" className="opacity-50" />
          </div>
          
          <Navbar />
          
          <main className="flex-grow relative z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/bespoke" element={<BespokeConsultant />} />
              <Route path="/story" element={<Story />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/agent-manager" element={<AgentManager />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          
          <Footer />
          
          {/* Top Layer Sparkles - Very sparse for parallax feel */}
          <div className="fixed inset-0 pointer-events-none z-[100]">
             <GoldDust count={15} intensity="subtle" className="opacity-20" />
          </div>
          
          <Chatbot />
        </div>
      </Router>
    </CartProvider>
  );
};

export default App;
