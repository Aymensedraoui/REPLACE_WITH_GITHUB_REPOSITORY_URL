import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.05),transparent_70%)]" />

        {/* Animated Blobs */}
        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{
                x: [0, 100, 0],
                y: [0, 50, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-24 -left-24 w-[600px] h-[600px] bg-brand-caramel/5 rounded-full blur-[120px]"
            />
            <motion.div
              animate={{
                x: [0, -80, 0],
                y: [0, 100, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-48 -right-24 w-[800px] h-[800px] bg-brand-cocoa/20 rounded-full blur-[150px]"
            />
          </>
        )}
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute left-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-brand-caramel/20 to-transparent" />
        <div className="absolute right-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-brand-caramel/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: LUXURY_EASE }}
            className="inline-flex items-center gap-4 mb-8"
          >
            <div className="h-px w-8 bg-brand-caramel/40" />
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold">
              Rabat · Témara · Maison de douceurs
            </span>
            <div className="h-px w-8 bg-brand-caramel/40" />
          </motion.div>

          <h1 className="text-6xl md:text-[120px] font-serif text-brand-cream leading-[0.9] mb-10 tracking-tight">
            L'Élégance du <br />
            <span className="italic text-brand-caramel inline-block mt-4">Fait Main</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="max-w-2xl mx-auto text-brand-cream/50 text-lg md:text-xl font-light mb-16 leading-relaxed"
          >
            Découvrez l'excellence de la pâtisserie artisanale marocaine.
            Nos Cookies Signatures et Dattes Farcies sont conçus pour sublimer vos moments d'exception.
          </motion.p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.02, backgroundColor: '#F5EFE6', color: '#0A0A0A' }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="luxury-button-primary min-w-[240px] shadow-[0_20px_50px_rgba(198,142,94,0.15)]"
            >
              Commander maintenant
            </motion.a>
            <motion.a
              href="#products"
              className="group flex items-center gap-3 text-brand-cream/80 text-xs uppercase tracking-[0.3em] font-bold transition-colors hover:text-brand-caramel"
            >
              Voir nos créations
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 bg-brand-caramel/20 rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
                <ChevronRight size={16} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
              </div>
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Side vertical text - Editorial flair */}
      <div className="hidden lg:block absolute left-12 top-1/2 -translate-y-1/2 overflow-hidden h-64 pointer-events-none">
        <span className="vertical-text text-[10px] uppercase tracking-[0.6em] text-brand-cream/20 font-bold whitespace-nowrap">
          Artisanal & Traditionnel — Rabat Maroc
        </span>
      </div>

      <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 overflow-hidden h-64 pointer-events-none">
        <span className="vertical-text text-[10px] uppercase tracking-[0.6em] text-brand-cream/20 font-bold whitespace-nowrap">
          Collection Signature 2024
        </span>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="text-[8px] uppercase tracking-[0.4em] text-brand-cream/30">Découvrir</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-16 bg-gradient-to-b from-brand-caramel/60 via-brand-caramel/20 to-transparent"
        />
      </div>
    </section>
  );
};

export default Hero;
