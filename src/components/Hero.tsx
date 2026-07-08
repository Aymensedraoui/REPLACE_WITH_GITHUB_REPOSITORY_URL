import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { MessageCircle, ChevronRight } from 'lucide-react';
import { WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[110vh] flex items-center justify-center overflow-hidden bg-luxury-black pt-20">
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(198,142,94,0.15),transparent_70%)]" />

        <motion.div
          style={{ y: shouldReduceMotion ? 0 : y1 }}
          className="absolute top-[15%] left-[10%] w-[40vw] h-[40vw] bg-brand-caramel/5 rounded-full blur-[120px] animate-subtle-pulse"
        />
        <motion.div
          style={{ y: shouldReduceMotion ? 0 : y2 }}
          className="absolute bottom-[10%] right-[5%] w-[50vw] h-[50vw] bg-brand-cocoa/20 rounded-full blur-[150px]"
        />

        {/* Animated Lines */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-brand-caramel/20 to-transparent" />
          <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-brand-caramel/20 to-transparent" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          style={{ opacity: shouldReduceMotion ? 1 : opacity }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1, ease: LUXURY_EASE }}
            className="inline-flex items-center gap-3 px-4 py-2 border border-brand-caramel/20 rounded-full mb-10 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-brand-caramel animate-pulse" />
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[9px] font-bold">
              Artisanat d'Excellence · Rabat
            </span>
          </motion.div>

          <h1 className="text-6xl md:text-[120px] font-serif text-brand-cream leading-[0.9] mb-12 tracking-tight">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.4, duration: 1.2, ease: LUXURY_EASE }}
                className="block"
              >
                L'Incomparable
              </motion.span>
            </span>
            <span className="block overflow-hidden italic text-brand-caramel font-normal mt-2">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.6, duration: 1.2, ease: LUXURY_EASE }}
                className="block"
              >
                Douceur
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="max-w-2xl mx-auto text-brand-cream/50 text-lg md:text-xl font-light mb-16 leading-relaxed"
          >
            Maison Zey's Sweetness réinvente les classiques de la pâtisserie <br className="hidden md:block" />
            pour des moments de pure exception. Signature Cookies & Dattes Farcies.
          </motion.p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <motion.a
              href={WHATSAPP_LINK}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              whileHover={{ scale: 1.05, backgroundColor: '#D4A373' }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-3 w-full md:w-auto justify-center group"
            >
              <MessageCircle size={18} className="transition-transform group-hover:rotate-12" />
              <span className="text-xs uppercase tracking-widest font-bold">Commander maintenant</span>
            </motion.a>
            <motion.a
              href="#products"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="group text-brand-cream flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-medium"
            >
              Explorer la Collection
              <div className="relative">
                <ChevronRight size={18} className="text-brand-caramel transition-transform group-hover:translate-x-2" />
                <motion.div
                  className="absolute inset-0 bg-brand-caramel/20 blur-md rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [0, 0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Vertical Brand Label */}
      <div className="absolute left-8 bottom-24 hidden lg:block overflow-hidden">
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="vertical-text text-[10px] uppercase tracking-[0.5em] text-brand-cream/20 font-light"
        >
          Est. 2024 · Rabat & Témara
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <span className="text-[8px] uppercase tracking-[0.4em] text-brand-cream/30">Défiler</span>
          <div className="w-px h-16 bg-gradient-to-b from-brand-caramel to-transparent relative overflow-hidden">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-1/2 bg-brand-cream"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
