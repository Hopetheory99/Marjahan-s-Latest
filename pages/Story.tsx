import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Quote, Sparkles, MapPin, Award, HeartHandshake } from 'lucide-react';

const Story: React.FC = () => {
  return (
    <div className="bg-[#FDFDFD]">
      {/* Narrative Hero */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover opacity-20"
            alt="Old Dhaka Streets"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FDFDFD]"></div>
        </div>

        <div className="relative text-center max-w-4xl px-4 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Quote size={48} className="text-gold/30 mx-auto mb-4" />
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-emerald-950 leading-tight">
              A Legacy Forged in <br />
              <span className="gold-text-gradient italic">Gold & Grit</span>
            </h1>
            <p className="mt-8 text-2xl font-serif italic text-gold tracking-widest uppercase">
              Where Luxury Meets Affordability
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Journey */}
      <section className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="w-20 h-px bg-gold"></div>
          <h2 className="text-4xl font-serif font-bold text-emerald-900">
            From a Small Workshop in Old Dhaka
          </h2>
          <p className="text-lg text-gray-500 font-light leading-relaxed">
            In 1994, Marjahan Begum opened a tiny stall in the heart of Old
            Dhaka with nothing but a set of jeweler's tools and a vision: to
            bring the opulence of the Mughal courts to the everyday woman.
          </p>
          <p className="text-lg text-gray-500 font-light leading-relaxed italic border-l-4 border-gold pl-6">
            "Gold is more than a metal in our culture; it's a blessing, a
            security, and a story we pass to our daughters. I wanted every story
            to be beautiful and, more importantly, attainable."
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="aspect-square rounded-3xl overflow-hidden shadow-2xl rotate-3"
        >
          <img
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1000"
            alt="Old Dhaka Artisan"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* The Slogan Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-12">
          <HeartHandshake className="mx-auto text-gold" size={48} />
          <div className="space-y-6">
            <h2 className="text-4xl font-serif font-bold text-emerald-900 uppercase tracking-tight">
              Our Mission: Luxury Meets Affordability
            </h2>
            <p className="text-xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed italic">
              At Marjahan's, we believe that luxury shouldn't be a gatekept
              privilege. By maintaining direct relationships with master
              artisans and streamlining our operations in Banani, we offer
              boutique-level 22K gold craftsmanship at prices that allow every
              woman to wear her heritage with pride.
            </p>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-emerald-950 text-white py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl font-serif font-bold">
              The Pillars of Marjahan's
            </h2>
            <p className="text-emerald-200/60 font-light">
              How we maintain our standard across generations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Sparkles,
                title: 'Uncompromising Purity',
                desc: 'Every piece is 22K Hallmarked, ensuring your investment holds its value for lifetimes.',
              },
              {
                icon: MapPin,
                title: 'Local Heart',
                desc: 'We employ 50+ master artisans in Dhaka, keeping traditional techniques alive.',
              },
              {
                icon: Award,
                title: 'Nawabi Heritage',
                desc: 'Our designs are researched from historical archives of the Nawabs of Bengal.',
              },
            ].map((pill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-white/5 rounded-3xl border border-white/10 text-center space-y-4 group hover:bg-white/10 transition-all"
              >
                <pill.icon
                  className="text-gold mx-auto mb-4 group-hover:scale-110 transition-transform"
                  size={40}
                />
                <h3 className="text-xl font-serif font-bold">{pill.title}</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  {pill.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 text-center space-y-10">
        <h2 className="text-4xl font-serif font-bold text-emerald-900">
          Be Part of the Legacy
        </h2>
        <div className="flex justify-center gap-4">
          {/* Use Link component for navigation instead of anchor tags for SPA experience */}
          <Link
            to="/shop"
            className="px-10 py-4 bg-emerald-900 text-white font-bold rounded-xl shadow-xl shadow-emerald-900/20 hover:bg-black transition-all"
          >
            Shop the Collection
          </Link>
          {/* Use Link component for navigation instead of anchor tags for SPA experience */}
          <Link
            to="/shop"
            className="px-10 py-4 border-2 border-emerald-900 text-emerald-900 font-bold rounded-xl hover:bg-emerald-50 transition-all"
          >
            Visit our Boutique
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Story;
