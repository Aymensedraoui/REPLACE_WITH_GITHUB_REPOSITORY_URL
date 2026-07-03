import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { MessageCircle, ChevronDown } from 'lucide-react';
import { LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const initialY = shouldReduceMotion ? 0 : 30;
  const initialOpacity = 0;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Background Cinematic Image */}
      <motion.div
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/40 via-luxury-black/20 to-luxury-black z-10" />
        <img
          src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Cookies"
          className="w-full h-full object-cover opacity-60 scale-110"
        />
      </motion.div>

      {/* Floating Decorative Elements */}
      <motion.div
        style={{ y: y2 }}
        className="absolute inset-0 z-10 pointer-events-none"
      >
        <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] bg-brand-caramel/10 rounded-full blur-[120px] motion-safe:animate-subtle-pulse" />
        <div className="absolute bottom-[10%] right-[5%] w-[40vw] h-[40vw] bg-brand-cocoa/20 rounded-full blur-[150px] motion-safe:animate-subtle-pulse" style={{ animationDelay: '-2s' }} />
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 pt-20">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: initialOpacity, y: initialY }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.8 : 1.5, ease: LUXURY_EASE }}
            className="mb-8"
          >
            <span className="inline-block text-brand-caramel tracking-[0.5em] uppercase text-[10px] md:text-xs font-semibold mb-4 border-b border-brand-caramel/30 pb-2">
              Édition Limitée · Rabat & Témara
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: initialOpacity, y: shouldReduceMotion ? 0 : 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.8 : 1.5, delay: 0.2, ease: LUXURY_EASE }}
            className="text-5xl md:text-9xl font-serif text-brand-cream leading-[0.9] mb-8"
          >
            L'Éclat de la <br />
            <span className="italic text-brand-caramel font-normal">Douceur</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: initialOpacity }}
            animate={{ opacity: 1 }}
            transition={{ duration: shouldReduceMotion ? 1 : 2, delay: 0.6, ease: LUXURY_EASE }}
            className="max-w-2xl mx-auto text-brand-cream/70 text-lg md:text-2xl font-light mb-14 leading-relaxed tracking-wide"
          >
            Maison Zey’s Sweetness réinvente la pâtisserie artisanale.
            Découvrez nos Signature Cookies et Dattes Farcies d'exception.
          </motion.p>

          <motion.div
            initial={{ opacity: initialOpacity, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.5 : 1, delay: 1, ease: LUXURY_EASE }}
            className="flex flex-col md:flex-row items-center gap-8"
          >
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={shouldReduceMotion ? {} : { scale: 1.05, backgroundColor: '#D4A373' }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-4 px-10 py-5"
            >
              <MessageCircle size={20} />
              <span>Réserver une collection</span>
            </motion.a>

            <motion.a
              href="#products"
              whileHover={shouldReduceMotion ? {} : { x: 10 }}
              className="group text-brand-cream flex items-center gap-4 text-xs uppercase tracking-[0.3em] font-bold"
            >
              Voir les créations
              <div className="w-12 h-px bg-brand-caramel/50 group-hover:w-16 transition-all duration-500" />
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-caramel/60 vertical-text h-20">Scroll</span>
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-brand-caramel/50" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
