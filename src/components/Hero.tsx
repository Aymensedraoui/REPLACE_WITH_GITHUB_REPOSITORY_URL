import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Phone, ChevronRight } from 'lucide-react';
import { WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  const y1 = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, shouldReduceMotion ? 1 : 0.95]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-luxury-black" />

        {/* Animated Orbs */}
        <motion.div
          style={{ y: y1 }}
          animate={shouldReduceMotion ? {} : {
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-5%] w-[60vw] h-[60vw] bg-brand-caramel/20 rounded-full blur-[120px]"
        />
        <motion.div
          style={{ y: y2 }}
          animate={shouldReduceMotion ? {} : {
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-brand-cocoa/40 rounded-full blur-[150px]"
        />

        {/* Subtle Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,10,0.8)_100%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          style={{ opacity, scale }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="h-px w-8 md:w-12 bg-brand-caramel/40" />
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] md:text-xs font-bold">
              Maison de douceurs · Rabat & Témara
            </span>
            <div className="h-px w-8 md:w-12 bg-brand-caramel/40" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: LUXURY_EASE, delay: 0.2 }}
            className="text-5xl md:text-9xl font-serif text-brand-cream leading-[1] mb-10 tracking-tight"
          >
            L'Épure du <br />
            <span className="italic text-brand-caramel relative">
              Plaisir
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, ease: LUXURY_EASE, delay: 1 }}
                className="absolute -bottom-2 left-0 h-px bg-gradient-to-r from-transparent via-brand-caramel/50 to-transparent"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: LUXURY_EASE, delay: 0.4 }}
            className="max-w-2xl mx-auto text-brand-cream/60 text-lg md:text-2xl font-light mb-14 leading-relaxed tracking-wide"
          >
            Des créations artisanales où chaque ingrédient raconte une histoire d'excellence.
            Découvrez nos Cookies Signatures et Dattes Farcies d'exception.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: LUXURY_EASE, delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-8"
          >
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-4 px-10 py-5 rounded-sm shadow-2xl shadow-brand-caramel/20 group"
            >
              <Phone size={18} className="transition-transform group-hover:rotate-12" />
              <span className="text-xs uppercase tracking-[0.2em] font-bold">Commander via WhatsApp</span>
            </motion.a>

            <motion.a
              href="#products"
              whileHover={shouldReduceMotion ? {} : { x: 8 }}
              className="group text-brand-cream flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-bold py-4"
            >
              Nos Créations
              <div className="relative flex items-center justify-center">
                <ChevronRight size={18} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
                <motion.div
                  animate={shouldReduceMotion ? { opacity: 0.3 } : { scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-brand-caramel rounded-full blur-md"
                />
              </div>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Side Text */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute left-8 bottom-24 hidden lg:block"
      >
        <span className="vertical-text text-[10px] uppercase tracking-[0.5em] text-brand-caramel/40 font-bold">
          Handcrafted in Morocco
        </span>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-cream/30 font-medium">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-brand-caramel/50 via-brand-caramel/20 to-transparent relative overflow-hidden">
          <motion.div
            animate={shouldReduceMotion ? { y: 20 } : { y: [0, 64, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-transparent via-brand-caramel to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
