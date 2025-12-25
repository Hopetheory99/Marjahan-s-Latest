import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  MapPin,
  TrendingUp,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  Heart,
  ShoppingBag,
  Facebook,
  Wand2,
} from 'lucide-react';
import { chatWithAssistant } from '../services/geminiService';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { PRODUCTS } from '../constants';
import { useCart } from '../contexts/CartContext';
import { z } from 'zod';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  suggestedProducts?: string[];
  sources?: { title: string; uri: string }[];
  isFallback?: boolean;
}

const messageSchema = z.object({
  content: z.string().min(1).max(500).trim(),
});

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { addToCart, formatPrice, toggleWishlist, isInWishlist } = useCart();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'Assalamu Alaikum! I am your personal Marjahan Heritage Concierge. It is an absolute honor to assist you today. Whether you are seeking our latest 2025 gold rates, exploring the signature Bridal line, or need guidance on a bespoke legacy piece, I am here to serve you with excellence.',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    const validation = messageSchema.safeParse({ content: textToSend });
    if (!validation.success || isLoading) return;

    const userMsg = validation.data.content;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await chatWithAssistant(userMsg);
    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content: response.text,
        suggestedProducts: response.suggestedProductIds,
        sources: response.sources,
        isFallback: (response as any).isFallback,
      },
    ]);
    setIsLoading(false);
  };

  const quickActions = [
    { label: 'Gold Rate', icon: <TrendingUp size={14} /> },
    { label: 'Our Boutique', icon: <MapPin size={14} /> },
    { label: 'New Arrivals', icon: <Sparkles size={14} /> },
    { label: 'Bespoke AI', icon: <Wand2 size={14} /> },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 50, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 40,
      transition: { duration: 0.3 },
    },
  };

  const messageVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-[#FDFDFD] rounded-[3.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.3)] w-[390px] sm:w-[480px] flex flex-col h-[820px] border border-gold/10 overflow-hidden"
          >
            {/* Jewel-Toned Luxury Header */}
            <div className="bg-[#052c22] p-10 flex justify-between items-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent"></div>

              <div className="flex items-center space-x-5 relative z-10">
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 backdrop-blur-md shadow-2xl"
                  >
                    <span className="text-gold font-serif text-3xl font-bold italic tracking-tighter">
                      M
                    </span>
                  </motion.div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-4 border-[#052c22] rounded-full shadow-lg" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-white font-serif text-xl font-bold tracking-tight">
                    Heritage Concierge
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-[9px] text-gold font-black uppercase tracking-[0.3em]">
                      Master Artisan Studio
                    </span>
                    <ShieldCheck size={12} className="text-emerald-400" />
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 text-white/60 hover:text-gold hover:bg-white/10 transition-all active:scale-90 border border-white/5 group"
              >
                <X
                  size={20}
                  className="group-hover:rotate-90 transition-transform duration-300"
                />
              </button>
            </div>

            {/* Chat Body with Subtle Royal Pattern */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-8 space-y-10 relative no-scrollbar"
              style={
                {
                  backgroundColor: '#FDFDFD',
                  backgroundImage: `radial-gradient(#D4AF37 0.8px, transparent 0.8px)`,
                  backgroundSize: '48px 48px',
                } as any
              }
            >
              {messages.map((msg, idx) => (
                <div key={idx} className="space-y-6">
                  <motion.div
                    variants={messageVariants}
                    initial="hidden"
                    animate="visible"
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] p-8 rounded-[2.5rem] text-[15px] font-sans leading-relaxed shadow-lg relative ${
                        msg.role === 'user'
                          ? 'bg-[#052c22] text-white rounded-tr-none border border-emerald-900/50 shadow-emerald-950/20'
                          : 'bg-white text-emerald-950 border border-gray-100 rounded-tl-none font-medium shadow-gray-200/50'
                      }`}
                    >
                      {msg.content.split('\n').map((line, i) => (
                        <p
                          key={i}
                          className={
                            line.startsWith('-')
                              ? 'ml-5 list-item mb-3'
                              : 'mb-4 last:mb-0'
                          }
                        >
                          {line}
                        </p>
                      ))}

                      {/* Action Buttons for Fallback States */}
                      {msg.isFallback && (
                        <div className="mt-8 grid grid-cols-1 gap-3">
                          <Link
                            to="/bespoke"
                            className="flex items-center justify-between px-6 py-4 bg-gold/5 border border-gold/20 rounded-2xl text-emerald-900 hover:bg-gold/10 transition-all group"
                          >
                            <div className="flex items-center gap-3">
                              <Wand2 size={18} className="text-gold" />
                              <span className="text-[11px] font-black uppercase tracking-widest">
                                Visit Bespoke Studio
                              </span>
                            </div>
                            <ArrowRight
                              size={16}
                              className="group-hover:translate-x-2 transition-transform"
                            />
                          </Link>
                          <a
                            href="https://www.facebook.com/Marjahans2025/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between px-6 py-4 bg-[#052c22] text-white rounded-2xl hover:bg-black transition-all group shadow-xl shadow-emerald-950/10"
                          >
                            <div className="flex items-center gap-3">
                              <Facebook size={18} className="text-gold" />
                              <span className="text-[11px] font-black uppercase tracking-widest">
                                Human Concierge
                              </span>
                            </div>
                            <ArrowRight
                              size={16}
                              className="group-hover:translate-x-2 transition-transform"
                            />
                          </a>
                        </div>
                      )}

                      {/* Grounding Sources */}
                      {msg.sources && msg.sources.length > 0 && (
                        <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
                          <span className="text-[9px] uppercase tracking-[0.4em] text-gray-400 font-black block">
                            Heritage Intelligence
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {msg.sources.map((src, sIdx) => (
                              <a
                                key={sIdx}
                                href={src.uri}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center space-x-2 px-4 py-1.5 bg-gray-50 border border-gray-100 rounded-xl text-[10px] text-gold hover:text-emerald-900 transition-colors font-bold shadow-sm"
                              >
                                <ExternalLink size={12} />
                                <span className="truncate max-w-[140px]">
                                  {src.title}
                                </span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>

                  {/* Elegant Horizontal Product Cards */}
                  {msg.suggestedProducts &&
                    msg.suggestedProducts.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex space-x-5 overflow-x-auto pb-6 pt-2 px-1 no-scrollbar"
                      >
                        {msg.suggestedProducts.map((pId) => {
                          const product = PRODUCTS.find((p) => p.id === pId);
                          if (!product) return null;
                          return (
                            <motion.div
                              key={pId}
                              whileHover={{ y: -8, scale: 1.02 }}
                              className="min-w-[240px] bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden group relative"
                            >
                              <div className="h-44 overflow-hidden relative">
                                <img
                                  src={product.images[0]}
                                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                                  alt={product.name}
                                />
                                <div className="absolute top-3 right-3">
                                  <button
                                    onClick={(e) => {
                                      e.preventDefault();
                                      toggleWishlist(product.id);
                                    }}
                                    className={`p-2.5 rounded-full backdrop-blur-xl border border-white/20 transition-all ${isInWishlist(product.id) ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-400'}`}
                                  >
                                    <Heart
                                      size={14}
                                      fill={
                                        isInWishlist(product.id)
                                          ? 'currentColor'
                                          : 'none'
                                      }
                                    />
                                  </button>
                                </div>
                              </div>

                              <div className="p-5 space-y-4">
                                <h4 className="text-[13px] font-serif font-bold text-emerald-950 line-clamp-1">
                                  {product.name}
                                </h4>
                                <div className="flex justify-between items-center">
                                  <span className="text-[14px] text-gold font-black">
                                    {formatPrice(
                                      product.price,
                                      product.priceBDT
                                    )}
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <button
                                      onClick={() => addToCart(product)}
                                      className="p-2.5 bg-gray-50 text-emerald-900 rounded-xl hover:bg-gold hover:text-white transition-all shadow-sm"
                                    >
                                      <ShoppingBag size={14} />
                                    </button>
                                    <Link
                                      to={`/product/${product.id}`}
                                      className="p-2.5 bg-[#052c22] text-white rounded-xl hover:bg-black transition-all shadow-lg"
                                    >
                                      <ArrowRight size={14} />
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </motion.div>
                    )}
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/90 backdrop-blur-md p-5 rounded-[2rem] shadow-lg border border-gray-100 rounded-tl-none flex items-center space-x-4">
                    <div className="flex space-x-1.5">
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="w-2 h-2 bg-gold rounded-full"
                      ></motion.div>
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{
                          repeat: Infinity,
                          duration: 1,
                          delay: 0.2,
                        }}
                        className="w-2 h-2 bg-gold rounded-full"
                      ></motion.div>
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{
                          repeat: Infinity,
                          duration: 1,
                          delay: 0.4,
                        }}
                        className="w-2 h-2 bg-gold rounded-full"
                      ></motion.div>
                    </div>
                    <span className="text-gray-400 font-serif italic text-xs">
                      Consulting the Royal Archives...
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Premium Interaction Zone */}
            <div className="p-10 bg-white border-t border-gray-100 space-y-8">
              <div className="flex flex-wrap gap-3">
                {quickActions.map((action, i) => (
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      y: -3,
                      backgroundColor: '#052c22',
                      color: '#FFF',
                    }}
                    whileTap={{ scale: 0.95 }}
                    key={i}
                    onClick={() => handleSend(action.label)}
                    className="flex items-center space-x-3 px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-[10px] font-black text-emerald-900/70 hover:border-emerald-900 transition-all uppercase tracking-widest active:scale-95 shadow-sm"
                  >
                    <span className="text-gold">{action.icon}</span>
                    <span>{action.label}</span>
                  </motion.button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="flex items-center space-x-4 bg-gray-50 rounded-[2.5rem] p-2 border border-gray-200 focus-within:border-gold/50 focus-within:bg-white transition-all shadow-inner group"
              >
                <input
                  type="text"
                  placeholder="How may we assist you today?"
                  className="flex-1 text-[15px] border-none focus:ring-0 bg-transparent px-6 py-4 font-medium placeholder:text-gray-300"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="w-14 h-14 rounded-[1.8rem] bg-gold text-white flex items-center justify-center hover:bg-[#052c22] transition-all disabled:bg-gray-200 shadow-xl shadow-gold/20 active:scale-90"
                >
                  <Send size={22} />
                </button>
              </form>
            </div>
          </motion.div>
        ) : (
          <motion.button
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            whileHover={{ scale: 1.1, y: -10 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="w-24 h-24 rounded-[3.5rem] bg-[#052c22] text-white flex items-center justify-center shadow-[0_25px_80px_rgba(6,78,59,0.5)] relative group p-7 border-4 border-white/10"
          >
            <div className="absolute inset-0 rounded-[3.5rem] bg-gold opacity-0 group-hover:opacity-20 animate-pulse transition-opacity"></div>
            <div className="relative">
              <MessageSquare
                size={40}
                className="group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gold rounded-full border-4 border-[#052c22] flex items-center justify-center shadow-lg">
                <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
              </div>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
