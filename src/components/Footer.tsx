import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-40 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Background Decorative element */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-caramel/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
          <div className="lg:col-span-5 space-y-10">
            <a href="#" className="flex flex-col group">
              <span className="text-3xl md:text-4xl font-serif font-bold tracking-tighter text-brand-cream leading-none">
                ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.5em] text-brand-cream/40 group-hover:text-brand-caramel transition-colors duration-500 mt-2">
                Maison de douceurs
              </span>
            </a>
            <p className="text-brand-cream/50 font-light text-lg leading-relaxed max-w-sm italic">
              "L'art de transformer des ingrédients nobles en moments d'exception. Artisanat passionné de Rabat à Témara."
            </p>
            <div className="flex gap-6">
              <motion.a
                whileHover={{ y: -5, color: '#C68E5E' }}
                href="#"
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream transition-all duration-500"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -5, color: '#C68E5E' }}
                href={WHATSAPP_LINK}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream transition-all duration-500"
              >
                <Phone size={20} />
              </motion.a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Navigation</h4>
            <ul className="space-y-6">
              {['Collections', 'Notre Histoire', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-brand-cream/60 hover:text-brand-cream transition-colors text-sm uppercase tracking-widest flex items-center gap-2 group"
                  >
                    <span>{item}</span>
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Conciergerie</h4>
            <ul className="space-y-8">
              <li className="flex items-start gap-5 text-brand-cream/60 group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-caramel/20 transition-colors duration-500">
                  <MapPin size={18} className="text-brand-caramel" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-brand-cream/40">Localisation</span>
                  <p className="text-brand-cream group-hover:text-brand-caramel transition-colors italic">Rabat & Témara, Maroc</p>
                </div>
              </li>
              <li className="flex items-start gap-5 text-brand-cream/60 group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-caramel/20 transition-colors duration-500">
                  <Phone size={18} className="text-brand-caramel" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-brand-cream/40">WhatsApp</span>
                  <p className="text-brand-cream group-hover:text-brand-caramel transition-colors">+212 6 00 00 00 00</p>
                </div>
              </li>
              <li className="flex items-start gap-5 text-brand-cream/60 group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-caramel/20 transition-colors duration-500">
                  <Mail size={18} className="text-brand-caramel" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-brand-cream/40">Email</span>
                  <p className="text-brand-cream group-hover:text-brand-caramel transition-colors">contact@zeyssweetness.com</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/20 text-[9px] uppercase tracking-[0.4em] font-bold">
          <div className="flex flex-col md:flex-row gap-4 md:gap-12 items-center text-center md:text-left">
            <span>© 2024 Zey's Sweetness. All rights reserved.</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-brand-caramel transition-colors">Privacy</a>
              <a href="#" className="hover:text-brand-caramel transition-colors">Terms</a>
            </div>
          </div>
          <div className="text-brand-caramel/40">
            Handcrafted with Passion
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
