import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone, ChevronRight } from 'lucide-react';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;
const HERO_IMAGE = "https://images.unsplash.com/photo-1582298538104-fe2e74c27f59?auto=format&fit=crop&q=80&w=2000";

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: LUXURY_EASE },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={HERO_IMAGE}
            alt="Luxury Dessert"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-luxury-black/60 to-luxury-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,10,0.8)_100%)]" />
        </motion.div>

        {/* Floating Decorative Elements */}
        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{
                y: [-20, 20, -20],
                rotate: [0, 5, 0],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 right-[10%] w-64 h-64 bg-brand-caramel/5 rounded-full blur-[80px]"
            />
            <motion.div
              animate={{
                y: [20, -20, 20],
                rotate: [0, -5, 0],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-1/4 left-[10%] w-80 h-80 bg-brand-cocoa/20 rounded-full blur-[100px]"
            />
          </>
        )}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-block text-brand-caramel tracking-[0.4em] uppercase text-xs mb-4 font-bold">
              Maison de douceurs · Rabat & Témara
            </span>
            <div className="w-12 h-px bg-brand-caramel/40 mx-auto" />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-8xl lg:text-9xl font-serif text-brand-cream leading-[1.05] tracking-tight"
          >
            L'Équilibre Parfait de la <br />
            <span className="italic text-brand-caramel text-glow-gold">Haute Gourmandise</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-brand-cream/70 text-lg md:text-xl font-light leading-relaxed mb-12"
          >
            Succombez à l'exclusivité de nos Cookies Signatures et Dattes Farcies.
            Une fusion audacieuse entre tradition marocaine et élégance contemporaine.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row items-center justify-center gap-8"
          >
            <motion.a
              href="https://wa.me/212600000000"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-3 w-full md:w-auto justify-center min-w-[280px]"
            >
              <Phone size={16} />
              <span>Commander sur WhatsApp</span>
            </motion.a>
            <motion.a
              href="#products"
              whileHover={{ x: 5 }}
              className="group text-brand-cream flex items-center gap-3 font-medium tracking-[0.2em] uppercase text-xs"
            >
              Découvrir la Collection
              <ChevronRight size={18} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/30 vertical-text">Défiler</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-16 bg-gradient-to-b from-brand-caramel via-brand-caramel/20 to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
