import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, ChevronRight } from 'lucide-react';
import { LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.15),transparent_70%)]" />

        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
                x: [0, 20, 0],
                y: [0, -20, 0],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-brand-caramel/10 rounded-full blur-[120px]"
            />
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2],
                x: [0, -30, 0],
                y: [0, 30, 0],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-20 -right-20 w-[600px] h-[600px] bg-brand-cocoa/30 rounded-full blur-[150px]"
            />
          </>
        )}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Editorial Content */}
        <div className="lg:col-span-8 text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
          >
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-flex items-center gap-3 text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 font-bold"
            >
              <span className="w-8 h-px bg-brand-caramel" />
              Maison de douceurs · Rabat & Témara
            </motion.span>

            <h1 className="text-6xl md:text-[100px] font-serif text-brand-cream leading-[0.95] mb-10 tracking-tighter">
              L'Art de la <br />
              <span className="italic text-brand-caramel font-normal">Douceur Infinie</span>
            </h1>

            <p className="max-w-xl text-brand-cream/60 text-lg md:text-xl font-light mb-14 leading-relaxed">
              L'excellence de la pâtisserie marocaine réinventée.
              Des créations artisanales où chaque bouchée raconte une histoire de passion et de luxe.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-8">
              <motion.a
                href={WHATSAPP_LINK}
                whileHover={{ scale: 1.02, backgroundColor: '#D4A373' }}
                whileTap={{ scale: 0.98 }}
                className="luxury-button-primary flex items-center gap-3 w-full sm:w-auto justify-center group"
              >
                <MessageCircle size={18} className="transition-transform group-hover:rotate-12" />
                <span>Commander l'Exception</span>
              </motion.a>

              <motion.a
                href="#products"
                className="group flex items-center gap-3 text-brand-cream tracking-[0.2em] uppercase text-[10px] font-bold"
              >
                <span>Découvrir la Collection</span>
                <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-white/10 group-hover:border-brand-caramel transition-colors">
                  <ChevronRight size={14} className="text-brand-caramel group-hover:translate-x-0.5 transition-transform" />
                </div>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Decorative Vertical Text */}
        <div className="hidden lg:block lg:col-span-4 h-full relative">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            transition={{ delay: 1, duration: 2 }}
            className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-8"
          >
            <span className="vertical-text text-6xl font-serif tracking-[0.5em] uppercase whitespace-nowrap">
              Premium Artisanal
            </span>
            <span className="vertical-text text-6xl font-serif tracking-[0.5em] uppercase italic text-brand-caramel whitespace-nowrap">
              Zey's Sweetness
            </span>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/30 vertical-text h-20">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-brand-caramel to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
