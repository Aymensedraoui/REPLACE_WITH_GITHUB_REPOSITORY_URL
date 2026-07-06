import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, ChevronRight, Sparkles } from 'lucide-react';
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
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: LUXURY_EASE,
      },
    },
  };

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-luxury-black pt-20">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent_70%)]" />

        {/* Animated Orbs */}
        <motion.div
          animate={shouldReduceMotion ? {} : {
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-brand-caramel/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={shouldReduceMotion ? {} : {
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
            x: [0, -40, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 -right-20 w-[700px] h-[700px] bg-brand-cocoa/40 rounded-full blur-[150px]"
        />

        {/* Floating Accent Elements */}
        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[20%] right-[15%] text-brand-caramel/20"
            >
              <Sparkles size={40} />
            </motion.div>
            <motion.div
              animate={{ y: [0, 25, 0], rotate: [0, -15, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[25%] left-[10%] text-brand-rose/20"
            >
              <Sparkles size={24} />
            </motion.div>
          </>
        )}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-3 text-brand-caramel tracking-[0.4em] uppercase text-[10px] md:text-xs font-semibold">
              <span className="w-8 h-px bg-brand-caramel/40" />
              Maison de douceurs · Rabat & Témara
              <span className="w-8 h-px bg-brand-caramel/40" />
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-8xl lg:text-9xl font-serif text-brand-cream leading-[1.05] mb-10 tracking-tight"
          >
            L'Éclat de la <br />
            <span className="italic font-normal text-brand-caramel block mt-2">Douceur Artisanale</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-brand-cream/60 text-lg md:text-xl font-light mb-14 leading-relaxed"
          >
            Où chaque création raconte une histoire d'excellence.
            Découvrez nos Cookies Signatures et Dattes Farcies,
            confectionnés à la main pour les palais les plus exigeants.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-8 w-full sm:w-auto"
          >
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center justify-center gap-3 w-full sm:w-auto min-w-[240px]"
            >
              <MessageCircle size={18} />
              <span>Commander via WhatsApp</span>
            </motion.a>

            <motion.a
              href="#products"
              whileHover={{ x: 5 }}
              className="group flex items-center gap-3 text-brand-cream/80 hover:text-brand-caramel transition-all duration-300 font-medium tracking-[0.2em] text-xs uppercase"
            >
              Voir la collection
              <ChevronRight size={16} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Side Text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block overflow-hidden">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE, delay: 1 }}
          className="vertical-text text-[10px] uppercase tracking-[0.5em] text-brand-caramel/30 font-medium"
        >
          Handcrafted with Passion & Excellence
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/30">Découvrir</span>
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-16 bg-gradient-to-b from-brand-caramel/50 to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
