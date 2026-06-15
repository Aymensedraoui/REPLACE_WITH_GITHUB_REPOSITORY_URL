import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Phone, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, shouldReduceMotion ? 1 : 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          style={{ scale, opacity }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,142,94,0.12),transparent_70%)]"
        />

        {/* Animated Orbs */}
        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{
                x: [0, 50, 0],
                y: [0, 30, 0],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-brand-caramel/10 rounded-full blur-[120px]"
            />
            <motion.div
              animate={{
                x: [0, -40, 0],
                y: [0, 60, 0],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-1/4 -right-20 w-[700px] h-[700px] bg-brand-cocoa/20 rounded-full blur-[150px]"
            />
          </>
        )}
      </div>

      <div className="relative z-10 section-container text-center">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: y1 }}
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="inline-block text-brand-caramel uppercase text-[10px] md:text-xs mb-8 font-semibold tracking-[0.3em]"
          >
            Maison de douceurs · Rabat & Témara
          </motion.span>

          <h1 className="text-6xl md:text-[10rem] font-serif text-brand-cream leading-[0.85] mb-12 flex flex-col items-center">
            <span className="relative">
              L'Art de la
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
                className="absolute -bottom-2 left-0 h-[1px] bg-brand-caramel/30"
              />
            </span>
            <span className="italic text-brand-caramel mt-4 block text-glow">Haute Pâtisserie</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="max-w-2xl mx-auto text-brand-cream/60 text-lg md:text-2xl font-light mb-16 leading-relaxed"
          >
            Experience the pinnacle of artisanal Moroccan sweets. <br className="hidden md:block" />
            Handcrafted Signature Cookies and exquisite Stuffed Dates made for the refined palate.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col md:flex-row items-center justify-center gap-8"
          >
            <motion.a
              href="https://wa.me/212600000000"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-4 group"
            >
              <Phone size={18} className="transition-transform group-hover:rotate-12" />
              <span>Commander via WhatsApp</span>
            </motion.a>

            <motion.a
              href="#products"
              whileHover={{ x: 8 }}
              className="group text-brand-cream flex items-center gap-3 text-xs md:text-sm uppercase tracking-[0.2em] font-medium"
            >
              Découvrir la collection
              <div className="relative">
                <ChevronRight size={18} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
                <motion.div
                  className="absolute inset-0 bg-brand-caramel/20 blur-md rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Decorative Elements */}
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-20 left-10 md:left-20 pointer-events-none"
      >
        <div className="w-px h-32 bg-gradient-to-b from-brand-caramel/50 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="absolute top-40 right-10 md:right-20 pointer-events-none hidden md:block"
      >
        <div className="w-px h-32 bg-gradient-to-t from-brand-caramel/50 to-transparent" />
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] uppercase tracking-[0.4em] text-brand-caramel/60 font-bold">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-brand-caramel/40 to-transparent overflow-hidden">
          {!shouldReduceMotion && (
            <motion.div
              animate={{ y: [0, 64, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-1/2 bg-brand-caramel"
            />
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
