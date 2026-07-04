import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ShoppingBag, ChevronDown } from 'lucide-react';
import { LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        {/* Soft Ambient Glows */}
        <motion.div
          animate={shouldReduceMotion ? {} : {
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-brand-caramel/20 rounded-full blur-[150px]"
        />
        <motion.div
          animate={shouldReduceMotion ? {} : {
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
            x: [0, -60, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-10%] left-[-10%] w-[700px] h-[700px] bg-brand-cocoa/40 rounded-full blur-[150px]"
        />

        {/* Animated Grid/Lines for Depth */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#C68E5E_1px,transparent_1px),linear-gradient(to_bottom,#C68E5E_1px,transparent_1px)] bg-[size:100px_100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE }}
        >
          {/* Editorial Tagline */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-brand-caramel/30" />
            <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] font-bold">
              Maison de douceurs · Rabat & Témara
            </span>
            <div className="w-12 h-px bg-brand-caramel/30" />
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl md:text-[120px] font-serif text-brand-cream leading-[0.95] mb-10 tracking-tight">
            L'Émotion du <br />
            <span className="italic text-brand-caramel relative">
              Grand Goût
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1, duration: 1.5, ease: LUXURY_EASE }}
                className="absolute -bottom-2 left-0 h-[2px] bg-gradient-to-r from-brand-caramel/50 to-transparent"
              />
            </span>
          </h1>

          {/* Persuasive Copy */}
          <p className="max-w-xl mx-auto text-brand-cream/50 text-base md:text-lg font-light mb-16 leading-relaxed tracking-wide">
            Découvrez une collection exclusive de douceurs artisanales, où l'excellence des ingrédients rencontre l'âme du terroir marocain.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-4 min-w-[280px] justify-center group"
            >
              <ShoppingBag size={18} className="transition-transform group-hover:rotate-12" />
              <span>Commander via WhatsApp</span>
            </motion.a>

            <motion.a
              href="#products"
              whileHover={{ x: 5 }}
              className="group text-brand-cream flex items-center gap-4 text-xs uppercase tracking-[0.4em] font-bold py-4"
            >
              <span className="relative">
                Explorer la collection
                <span className="absolute -bottom-2 left-0 w-full h-px bg-brand-cream/10 transition-all group-hover:bg-brand-caramel" />
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Vertical Side Texts */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-20 opacity-20">
        <span className="vertical-text text-[10px] uppercase tracking-[0.5em] font-medium">Est. 2024</span>
        <span className="vertical-text text-[10px] uppercase tracking-[0.5em] font-medium">Artisanal</span>
      </div>

      <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-20 opacity-20 text-right">
        <span className="vertical-text text-[10px] uppercase tracking-[0.5em] font-medium">Rabat</span>
        <span className="vertical-text text-[10px] uppercase tracking-[0.5em] font-medium">Témara</span>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-brand-cream/30">Découvrir</span>
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-brand-caramel/50"
        >
          <ChevronDown size={20} strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
