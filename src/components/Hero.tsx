import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Phone, ChevronRight } from 'lucide-react';
import { WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, shouldReduceMotion ? 1 : 0.9]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.12),transparent_70%)]" />

        {/* Animated Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-caramel/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.3, 0.1],
            x: [0, -80, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-brand-cocoa/30 rounded-full blur-[150px]"
        />

        {/* Floating Decorative Elements */}
        <motion.div style={{ y: y1 }} className="absolute top-1/4 right-10 md:right-20 opacity-20 pointer-events-none hidden lg:block">
          <div className="vertical-text text-brand-caramel tracking-[0.5em] text-[10px] uppercase font-bold">
            Artisanat d'Exception — Rabat
          </div>
        </motion.div>

        <motion.div style={{ y: y2 }} className="absolute bottom-1/4 left-10 md:left-20 opacity-20 pointer-events-none hidden lg:block">
          <div className="vertical-text text-brand-caramel tracking-[0.5em] text-[10px] uppercase font-bold">
            Maison Zey's Sweetness
          </div>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 max-w-7xl mx-auto px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
            className="inline-flex items-center gap-4 mb-8"
          >
            <div className="w-12 h-px bg-brand-caramel/50" />
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold">
              Édition Limitée
            </span>
            <div className="w-12 h-px bg-brand-caramel/50" />
          </motion.div>

          <h1 className="text-6xl md:text-[120px] font-serif text-brand-cream leading-[0.9] mb-12 tracking-tight">
            L'Éclat de la <br />
            <span className="italic text-brand-caramel">Douceur</span>
          </h1>

          <p className="max-w-2xl mx-auto text-brand-cream/60 text-lg md:text-2xl font-light mb-16 leading-relaxed">
            Une symphonie de saveurs rares et de textures fondantes. <br className="hidden md:block" />
            Découvrez nos créations exclusives, façonnées à la main pour vos moments d'exception.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-4 group min-w-[280px] justify-center"
            >
              <Phone size={18} className="group-hover:rotate-12 transition-transform duration-300" />
              <span>Commander Maintenant</span>
            </motion.a>

            <motion.a
              href="#products"
              whileHover={{ x: 5 }}
              className="group text-brand-cream flex items-center gap-3 text-sm uppercase tracking-[0.3em] font-bold transition-colors hover:text-brand-caramel"
            >
              Voir la Collection
              <ChevronRight size={20} className="text-brand-caramel transition-transform group-hover:translate-x-2" />
            </motion.a>
          </div>
        </motion.div>
      </motion.div>

      {/* Hero Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-cream/30 font-medium">Découvrir</span>
        <div className="w-px h-20 bg-gradient-to-b from-brand-caramel via-brand-caramel/20 to-transparent" />
      </motion.div>

      {/* Visual Accents */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-luxury-black to-transparent z-10" />
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-luxury-black to-transparent z-10" />
    </section>
  );
};

export default Hero;
