import React from 'react';
import { Link } from 'react-router-dom';
import {
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Heart,
} from 'lucide-react';

const Footer: React.FC = () => {
  const facebookUrl = 'https://www.facebook.com/Marjahans2025/';

  return (
    <footer className="bg-emerald-950 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-1/4 w-px h-full bg-white/5"></div>
      <div className="absolute top-0 right-1/4 w-px h-full bg-white/5"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-16 relative z-10">
        {/* Brand */}
        <div className="space-y-8">
          <Link
            to="/"
            className="font-serif text-3xl font-bold tracking-widest block"
          >
            MARJAHAN<span className="text-gold">'S</span>
          </Link>
          <div className="space-y-2">
            <p className="text-xs font-bold text-gold uppercase tracking-[0.2em]">
              Where Luxury Meets Affordability
            </p>
            <p className="text-sm text-gray-400 leading-relaxed italic font-light">
              Celebrating the intricate artistry of Dhaka's master jewelers
              since 1994. Tradition refined for the modern heart.
            </p>
          </div>
          <div className="flex space-x-5">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-gold transition-all rounded-full border border-white/10"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-gold transition-all rounded-full border border-white/10"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-gold transition-all rounded-full border border-white/10"
            >
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Collections */}
        <div className="space-y-8">
          <h4 className="font-bold uppercase tracking-[0.2em] text-xs text-gold">
            The Collections
          </h4>
          <ul className="space-y-4 text-sm text-gray-400 font-light">
            <li>
              <Link
                to="/shop?cat=Necklace"
                className="hover:text-gold transition-colors"
              >
                Bridal Chokers
              </Link>
            </li>
            <li>
              <Link
                to="/shop?cat=Earring"
                className="hover:text-gold transition-colors"
              >
                Heritage Jhumkas
              </Link>
            </li>
            <li>
              <Link
                to="/shop?cat=Ring"
                className="hover:text-gold transition-colors"
              >
                Sultana Rings
              </Link>
            </li>
            <li>
              <Link
                to="/shop?cat=Bangle"
                className="hover:text-gold transition-colors"
              >
                Bangle Sets
              </Link>
            </li>
          </ul>
        </div>

        {/* Dhaka Boutique */}
        <div className="space-y-8">
          <h4 className="font-bold uppercase tracking-[0.2em] text-xs text-gold">
            Dhaka Flagship
          </h4>
          <ul className="space-y-5 text-sm text-gray-400 font-light">
            <li className="flex items-start space-x-4">
              <MapPin size={20} className="text-gold shrink-0" />
              <span>
                House 42, Road 18, Block E,
                <br />
                Banani, Dhaka 1213
              </span>
            </li>
            <li className="flex items-center space-x-4">
              <Phone size={20} className="text-gold shrink-0" />
              <span>+880 1711-223344</span>
            </li>
            <li className="flex items-center space-x-4">
              <Mail size={20} className="text-gold shrink-0" />
              <span>bespoke@marjahans.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter & Local Trust */}
        <div className="space-y-8">
          <h4 className="font-bold uppercase tracking-[0.2em] text-xs text-gold">
            Our Legacy
          </h4>
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center space-x-3">
              <ShieldCheck className="text-gold" size={20} />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                Hallmarked 22K
              </span>
            </div>
            <p className="text-[10px] text-gray-400 italic">
              Trusted by over 15,000 families across Bangladesh for three
              decades.
            </p>
            <div className="pt-2 flex items-center space-x-2 grayscale opacity-40">
              <div className="w-10 h-6 bg-pink-500 rounded text-[6px] text-white flex items-center justify-center font-bold">
                bKash
              </div>
              <div className="w-10 h-6 bg-orange-500 rounded text-[6px] text-white flex items-center justify-center font-bold">
                Nagad
              </div>
              <div className="w-10 h-6 bg-blue-600 rounded text-[6px] text-white flex items-center justify-center font-bold">
                VISA
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] text-gray-500 font-medium tracking-[0.3em] uppercase">
          &copy; {new Date().getFullYear()} Marjahan's Jewelry Heritage.
        </p>
        <div className="flex items-center space-x-1 text-[10px] text-gray-500 font-medium uppercase tracking-widest">
          <span>Crafted with</span>
          <Heart size={10} className="text-red-500 fill-current" />
          <span>in Bangladesh</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
