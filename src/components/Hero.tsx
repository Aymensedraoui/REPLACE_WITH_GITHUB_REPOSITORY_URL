import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: LUXURY_EASE },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black pt-20">
      {/* Background Cinematic Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_40%,rgba(198,142,94,0.12),transparent_70%)]" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-luxury-black to-transparent" />

        {/* Animated Background Highlights */}
        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
                x: [0, 50, 0],
                y: [0, -30, 0],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-caramel/10 rounded-full blur-[140px]"
            />
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.2, 0.4, 0.2],
                x: [0, -40, 0],
                y: [0, 40, 0],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-[-10%] left-[-5%] w-[700px] h-[700px] bg-brand-cocoa/40 rounded-full blur-[160px]"
            />
          </>
        )}
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 py-20 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="mb-10 flex items-center gap-4">
            <div className="h-px w-8 md:w-16 bg-brand-caramel/40" />
            <span className="text-[10px] md:text-xs text-brand-caramel tracking-[0.5em] uppercase font-bold">
              Maison de douceurs • Rabat & Témara
            </span>
            <div className="h-px w-8 md:w-16 bg-brand-caramel/40" />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-8xl lg:text-9xl font-serif text-brand-cream leading-[1] mb-10 tracking-tight"
          >
            L'Éclat du <br />
            <span className="italic text-brand-caramel font-normal">Savoir-Faire</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-brand-cream/60 text-base md:text-lg lg:text-xl font-light mb-16 leading-relaxed tracking-wide"
          >
            Une immersion sensorielle au cœur de l'artisanat marocain.
            Découvrez nos créations d'exception, où chaque bouchée raconte
            une histoire de luxe et de gourmandise.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12"
          >
            <a
              href={WHATSAPP_LINK}
              className="luxury-button-primary group inline-flex items-center gap-4 min-w-[240px] justify-center"
            >
              <span>Réserver une collection</span>
              <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" />
            </a>
            <a
              href="#products"
              className="text-brand-cream/80 text-[10px] uppercase tracking-[0.3em] font-bold hover:text-brand-caramel transition-colors duration-500 flex items-center gap-3"
            >
              Découvrir nos pièces
              <div className="w-10 h-px bg-brand-caramel/30" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Side Vertical Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 2 }}
        className="hidden xl:block absolute right-12 top-1/2 -translate-y-1/2"
      >
        <span className="vertical-text text-[10px] uppercase tracking-[0.8em] text-brand-cream/20 font-medium">
          Artisanal & Fait Main • Rabat
        </span>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-brand-cream/40 font-bold">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-brand-caramel/60" strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
