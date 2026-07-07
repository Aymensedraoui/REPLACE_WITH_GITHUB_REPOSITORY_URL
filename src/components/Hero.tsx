import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, ChevronRight } from 'lucide-react';
import { LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: LUXURY_EASE }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(198,142,94,0.15),transparent_70%)]" />

        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
                x: [0, 20, 0],
                y: [0, -20, 0]
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-brand-caramel/10 rounded-full blur-[140px]"
            />
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2],
                x: [0, -30, 0],
                y: [0, 30, 0]
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-1/4 -right-1/4 w-[700px] h-[700px] bg-brand-cocoa/40 rounded-full blur-[160px]"
            />

            {/* Floating "Light" accents */}
            <motion.div
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-[40vh] bg-gradient-to-b from-transparent via-brand-caramel/20 to-transparent"
            />
          </>
        )}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-4 mb-4">
            <span className="h-px w-8 bg-brand-caramel/40" />
            <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] font-bold">
              Artisanat d'Excellence · Rabat
            </span>
            <span className="h-px w-8 bg-brand-caramel/40" />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-[120px] font-serif text-brand-cream leading-[0.9] tracking-tighter"
          >
            L'Émotion du <br />
            <span className="italic text-brand-caramel font-normal">Gout Pur</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-brand-cream/60 text-lg md:text-xl font-light leading-relaxed"
          >
            Découvrez une collection exclusive de douceurs où chaque bouchée raconte une histoire d'héritage et de perfection.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row items-center justify-center gap-8 pt-8"
          >
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-3 px-10 py-5 group shadow-2xl"
            >
              <MessageCircle size={20} className="transition-transform group-hover:rotate-12" />
              <span className="uppercase tracking-[0.2em] text-xs font-bold">Commander maintenant</span>
            </motion.a>

            <motion.a
              href="#products"
              className="group text-brand-cream flex items-center gap-3 font-medium tracking-[0.2em] text-[10px] uppercase transition-colors hover:text-brand-caramel"
            >
              Explorer les créations
              <div className="relative flex items-center justify-center">
                <ChevronRight size={18} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
                <motion.div
                  className="absolute inset-0 bg-brand-caramel/20 blur-lg rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [0, 0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Editorial Vertical Text */}
      <div className="absolute left-10 bottom-24 hidden lg:block overflow-hidden">
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ delay: 1.5, duration: 1.5, ease: LUXURY_EASE }}
          className="vertical-text text-[10px] uppercase tracking-[0.5em] text-brand-cream/20 font-light"
        >
          Maison de Douceurs — Est. 2024
        </motion.div>
      </div>

      <div className="absolute right-10 bottom-24 hidden lg:block overflow-hidden">
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ delay: 1.7, duration: 1.5, ease: LUXURY_EASE }}
          className="vertical-text text-[10px] uppercase tracking-[0.5em] text-brand-cream/20 font-light"
        >
          Handcrafted in Morocco
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] uppercase tracking-[0.4em] text-brand-cream/30">Découvrir</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-16 bg-gradient-to-b from-brand-caramel/50 via-brand-caramel to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
