import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  BrainCircuit,
  Activity,
  BarChart3,
  Cpu,
  Layers,
  TrendingUp,
  Sparkles,
  ChevronRight,
  ShieldAlert,
  Globe2,
  Command,
} from 'lucide-react';
import { getAgentInsights } from '../services/geminiService';
import GoldDust from '../components/GoldDust';

const AgentManager: React.FC = () => {
  const [insights, setInsights] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [storeData, setStoreData] = useState({
    totalOrders: 0,
    wishlistCount: 0,
    activeCurrency: 'BDT',
    lastSync: new Date().toLocaleTimeString(),
  });

  useEffect(() => {
    const fetchData = async () => {
      const orders = JSON.parse(
        localStorage.getItem('marjahan_orders') || '[]'
      );
      const wishlist = JSON.parse(
        localStorage.getItem('marjahan_wishlist') || '[]'
      );

      const currentData = {
        totalOrders: orders.length,
        wishlistCount: wishlist.length,
        activeCurrency: localStorage.getItem('marjahan_currency') || 'BDT',
        lastSync: new Date().toLocaleTimeString(),
      };

      setStoreData(currentData);

      const aiInsights = await getAgentInsights(currentData);
      setInsights(aiInsights);
      setIsLoading(false);
    };

    fetchData();
  }, []);

  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white pt-32 pb-24 relative overflow-hidden">
      {/* Space-like Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#0a1a14_0%,#020617_100%)]" />
      <GoldDust
        count={80}
        intensity="rich"
        speed="slow"
        className="opacity-30"
      />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <header className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gold/20 rounded-xl flex items-center justify-center border border-gold/40 animate-pulse">
                <BrainCircuit className="text-gold" size={24} />
              </div>
              <span className="text-gold font-black uppercase tracking-[0.4em] text-[10px]">
                Neural Management System
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white tracking-tighter">
              Anti-gravity <br />
              <span className="gold-text-gradient italic font-light">
                Agent Manager
              </span>
            </h1>
          </div>
          <div className="glass-dark border border-gold/20 px-8 py-4 rounded-3xl flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[9px] font-black uppercase text-white/30 tracking-widest">
                System Latency
              </span>
              <span className="text-emerald-400 font-mono text-sm">
                24ms (Dhaka Node)
              </span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex flex-col items-end">
              <span className="text-[9px] font-black uppercase text-white/30 tracking-widest">
                Active Core
              </span>
              <span className="text-gold font-mono text-sm uppercase">
                Gemini 3 Pro
              </span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Intelligence Block */}
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="lg:col-span-8 glass-noir gold-border rounded-[3.5rem] p-12 relative group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
              <Zap size={64} className="text-gold" />
            </div>

            <div className="space-y-12">
              <div className="flex items-center gap-4">
                <Activity className="text-gold animate-pulse" />
                <h2 className="text-2xl font-serif font-bold uppercase tracking-widest">
                  Live Synaptic Analysis
                </h2>
              </div>

              {isLoading ? (
                <div className="space-y-8 py-12">
                  <div className="h-8 bg-white/5 animate-pulse rounded-full w-3/4" />
                  <div className="h-32 bg-white/5 animate-pulse rounded-[2rem] w-full" />
                  <div className="h-8 bg-white/5 animate-pulse rounded-full w-1/2" />
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-10"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-2">
                      <span className="text-[10px] font-black uppercase text-white/40 tracking-[0.2em]">
                        Efficiency Score
                      </span>
                      <div className="text-5xl font-serif font-bold text-gold">
                        {insights?.efficiencyScore}%
                      </div>
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] font-black uppercase text-white/40 tracking-[0.2em]">
                        Market Sentiment
                      </span>
                      <div className="text-xl font-bold text-white uppercase tracking-tight">
                        {insights?.marketSentiment}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] font-black uppercase text-white/40 tracking-[0.2em]">
                        Agent Status
                      </span>
                      <div className="flex items-center gap-2 text-emerald-400 font-black uppercase text-xs tracking-widest">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
                        {insights?.status}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 space-y-6">
                    <div className="flex items-center gap-4">
                      <Sparkles className="text-gold" size={18} />
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60">
                        AI Strategist Report
                      </h3>
                    </div>
                    <p className="text-xl font-serif italic text-white/80 leading-relaxed">
                      "{insights?.recommendation}"
                    </p>
                  </div>

                  <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="text-gold" size={18} />
                      <span className="text-xs font-bold uppercase text-white/30">
                        Top Emerging Archetype:
                      </span>
                      <span className="text-xs font-black uppercase text-gold tracking-widest">
                        {insights?.topPerformer}
                      </span>
                    </div>
                    <button className="flex items-center gap-2 text-[10px] font-black uppercase text-gold hover:text-white transition-colors tracking-widest">
                      Execute Protocol <ChevronRight size={14} />
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Side Control Panels */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div
              variants={floatingVariants}
              animate="animate"
              transition={{ delay: 1 }}
              className="glass-dark rounded-[3rem] p-10 border border-white/10 space-y-8"
            >
              <div className="flex items-center justify-between">
                <BarChart3 className="text-gold" size={24} />
                <Globe2 className="text-white/20" size={18} />
              </div>
              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/40">
                  Store Connectivity
                </h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase">
                      Orders Sync
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400">
                      {storeData.totalOrders} Units
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase">
                      Wishlist Pulse
                    </span>
                    <span className="text-[10px] font-mono text-gold">
                      {storeData.wishlistCount} Active
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={floatingVariants}
              animate="animate"
              transition={{ delay: 2 }}
              className="bg-gold p-10 rounded-[3rem] text-black space-y-6"
            >
              <Command size={24} />
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-bold leading-tight">
                  Neural Override
                </h3>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">
                  Manual AI Command Interface
                </p>
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ask Manager..."
                  className="w-full bg-black/10 border-none rounded-2xl py-4 px-6 text-sm placeholder:text-black/30 outline-none focus:ring-2 focus:ring-black/20"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Global Alert Strip */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mt-20 glass-noir rounded-2xl p-6 border border-emerald-500/20 flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <ShieldAlert className="text-emerald-400" size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">
              All Systems Nominal
            </span>
            <div className="h-4 w-px bg-white/10 mx-4" />
            <span className="text-[10px] font-medium text-white/40">
              Anti-gravity field stable at 1.04G. AI processing within
              threshold.
            </span>
          </div>
          <span className="text-[9px] font-mono text-white/20 uppercase">
            Sync: {storeData.lastSync}
          </span>
        </motion.div>
      </div>
    </div>
  );
};

export default AgentManager;
