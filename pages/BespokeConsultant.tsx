import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Wand2,
  Loader2,
  Download,
  MessageCircle,
  Info,
} from 'lucide-react';
import { generateBespokeDesign } from '../services/geminiService';
import GoldDust from '../components/GoldDust';

const BespokeConsultant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setGeneratedImage(null);
    const result = await generateBespokeDesign(prompt);
    setGeneratedImage(result);
    setIsGenerating(false);
  };

  const shareToWhatsApp = () => {
    const text = `Assalamu Alaikum Marjahan's! I've used your AI Studio to design a custom piece: "${prompt}". I'd like to discuss bringing this to life in 22K gold.`;
    window.open(
      `https://wa.me/8801711223344?text=${encodeURIComponent(text)}`,
      '_blank'
    );
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-24 relative overflow-hidden">
      <GoldDust count={40} speed="slow" className="opacity-20" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-32 items-start relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <span className="text-gold font-black uppercase tracking-[0.6em] text-[10px] flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gold/50"></span>
              AI Bespoke Studio
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white leading-tight">
              Design Your <br />
              <span className="gold-text-gradient italic font-light">
                Custom Legacy
              </span>
            </h1>
            <p className="text-xl text-white/40 font-light leading-relaxed italic">
              Bridge the gap between your imagination and our artisan's hammer.
              Describe your dream piece, and our AI will manifest it.
            </p>
          </div>

          <div className="glass-noir p-10 space-y-8 gold-border">
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-gold/60">
                The Vision
              </label>
              <textarea
                placeholder="e.g., A regal Sitahar necklace with intricate peacock motifs and cascading ruby droplets..."
                className="w-full bg-black/40 border-b border-white/10 p-4 focus:border-gold outline-none text-white font-serif italic text-lg transition-colors min-h-[120px]"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full py-6 bg-gold text-black font-black uppercase tracking-[0.4em] text-[11px] hover:bg-white transition-all shadow-[0_0_30px_rgba(212,175,55,0.2)] disabled:opacity-20 flex items-center justify-center gap-4 group"
            >
              {isGenerating ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Wand2
                  size={18}
                  className="group-hover:rotate-12 transition-transform"
                />
              )}
              {isGenerating ? 'Artisan is forging...' : 'Manifest My Design'}
            </button>
          </div>

          <div className="flex items-start gap-4 p-8 border border-white/5 bg-white/5 rounded-3xl">
            <Info className="text-gold shrink-0 mt-1" size={20} />
            <p className="text-[11px] text-white/30 uppercase tracking-widest leading-loose font-medium">
              * Note: Designs generated are visualizations. Final artisanal
              crafting in 22K gold may vary based on structural integrity and
              gemstone availability.
            </p>
          </div>
        </motion.div>

        <div className="relative aspect-square">
          <AnimatePresence mode="wait">
            {!generatedImage && !isGenerating ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full glass-noir gold-border rounded-[100px] flex flex-col items-center justify-center text-center p-12 space-y-6"
              >
                <div className="w-32 h-32 bg-gold/5 rounded-full flex items-center justify-center border border-gold/10">
                  <Sparkles size={48} className="text-gold/20" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif italic text-3xl text-white/20">
                    Awaiting your vision
                  </h3>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gold/20">
                    The forge is ready
                  </p>
                </div>
              </motion.div>
            ) : isGenerating ? (
              <motion.div
                key="loading"
                className="w-full h-full bg-[#080808] gold-border rounded-[100px] flex flex-col items-center justify-center space-y-8"
              >
                <div className="relative">
                  <div className="w-48 h-48 border border-gold/20 rounded-full animate-[spin_10s_linear_infinite]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 size={48} className="text-gold animate-spin" />
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <span className="block text-gold text-[10px] font-black uppercase tracking-[0.5em] animate-pulse">
                    Polishing Textures
                  </span>
                  <p className="text-white/20 font-serif italic text-lg">
                    Your legacy is taking shape...
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                className="w-full h-full relative group"
              >
                <div className="absolute -inset-4 bg-gold/20 blur-3xl opacity-50 rounded-full" />
                <div className="relative w-full h-full rounded-[100px] overflow-hidden gold-border shadow-2xl">
                  <img
                    src={generatedImage!}
                    alt="Generated Bespoke Jewelry"
                    className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

                  {/* Result Actions */}
                  <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                    <button
                      onClick={shareToWhatsApp}
                      className="px-8 py-4 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-gold transition-colors"
                    >
                      <MessageCircle size={16} />
                      Consult Expert
                    </button>
                    <button className="p-4 glass-noir text-white hover:text-gold transition-colors border-white/20">
                      <Download size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default BespokeConsultant;
