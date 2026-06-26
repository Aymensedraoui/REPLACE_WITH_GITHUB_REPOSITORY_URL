import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Phone, ChevronRight } from 'lucide-react';
import { LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, shouldReduceMotion ? 1 : 1.1]);

  const floatAnimation = shouldReduceMotion ? {} : {
    scale: [1, 1.1, 1],
    opacity: [0.3, 0.5, 0.3]
  };

  const floatAnimationSecondary = shouldReduceMotion ? {} : {
    scale: [1, 1.2, 1],
    opacity: [0.2, 0.4, 0.2]
  };

  return (
    <section className="relative min-h-[110vh] flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Background Cinematic Image */}
      <motion.div
        style={{ scale }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1559622214-f8a9850965bb?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury sweets background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-transparent to-luxury-black" />
      </motion.div>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <motion.div
          style={{ y: y1 }}
          animate={floatAnimation}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-caramel/20 rounded-full blur-[120px]"
        />
        <motion.div
          style={{ y: y2 }}
          animate={floatAnimationSecondary}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-cocoa/40 rounded-full blur-[150px]"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE }}
          style={{ opacity }}
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{ duration: 1.5, ease: LUXURY_EASE }}
            className="inline-block text-brand-caramel uppercase text-[10px] mb-8 font-bold"
          >
            Maison de douceurs · Rabat & Témara
          </motion.span>

          <h1 className="text-6xl md:text-9xl font-serif text-brand-cream leading-[1.1] mb-12 tracking-tight">
            L'Art de la <br />
            <motion.span
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 1.5, ease: LUXURY_EASE }}
              className="italic text-brand-caramel"
            >
              Haute Pâtisserie
            </motion.span>
          </h1>

          <p className="max-w-2xl mx-auto text-brand-cream/70 text-lg md:text-2xl font-light mb-16 leading-relaxed">
            Experience the pinnacle of artisanal Moroccan sweets. <br className="hidden md:block" />
            Handcrafted Signature Cookies and exquisite Stuffed Dates made for the refined palate.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary animate-subtle-pulse flex items-center gap-4 px-10 py-5 w-full md:w-auto justify-center group"
            >
              <Phone size={18} className="group-hover:rotate-12 transition-transform" />
              <span>Commander sur WhatsApp</span>
            </motion.a>
            <motion.a
              href="#products"
              whileHover={{ x: 5 }}
              className="group text-brand-cream flex items-center gap-3 font-bold tracking-[0.2em] uppercase text-[10px]"
            >
              Découvrir nos créations
              <ChevronRight size={18} className="text-brand-caramel transition-transform group-hover:translate-x-2" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] uppercase tracking-[0.5em] text-brand-caramel/50 vertical-text h-12">Scroll</span>
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-16 bg-gradient-to-b from-brand-caramel to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
