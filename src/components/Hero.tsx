import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Phone, ChevronRight } from 'lucide-react';
import { WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const y1Value = useTransform(scrollY, [0, 500], [0, 200]);
  const y2Value = useTransform(scrollY, [0, 500], [0, -150]);

  const y1 = shouldReduceMotion ? 0 : y1Value;
  const y2 = shouldReduceMotion ? 0 : y2Value;

  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent_70%)]" />

        {/* Animated Background Blobs */}
        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
                x: [0, 50, 0],
                y: [0, -30, 0]
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-caramel/10 rounded-full blur-[120px]"
            />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
                x: [0, -70, 0],
                y: [0, 40, 0]
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-[-10%] left-[-5%] w-[800px] h-[800px] bg-brand-cocoa/30 rounded-full blur-[150px]"
            />
          </>
        )}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Editorial Text */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-center gap-12">
           <motion.div
            style={{ y: y2 }}
            className="vertical-text text-[10px] uppercase tracking-[0.5em] text-brand-caramel/40 whitespace-nowrap"
          >
            Est. 2024 — Rabat & Témara
          </motion.div>
          <div className="w-px h-24 bg-gradient-to-b from-brand-caramel/40 to-transparent" />
        </div>

        {/* Center Content */}
        <div className="lg:col-span-10 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: LUXURY_EASE }}
          >
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              transition={{ duration: 2, ease: LUXURY_EASE }}
              className="inline-block text-brand-caramel uppercase text-[10px] md:text-xs mb-8 font-medium tracking-[0.5em]"
            >
              Maison de douceurs artisanale
            </motion.span>

            <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif text-brand-cream leading-[1.05] mb-10 tracking-tight">
              L'Équilibre <br />
              <span className="italic font-light text-brand-caramel">Parfait</span> du <br />
              Savoir-Faire
            </h1>

            <div className="flex flex-col lg:flex-row items-center lg:items-end gap-12">
               <p className="max-w-md text-brand-cream/50 text-base md:text-lg font-light leading-relaxed">
                Plongez dans l'univers de Zey's Sweetness, où chaque création est une célébration de l'excellence marocaine et du luxe contemporain.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-8">
                <motion.a
                  href={WHATSAPP_LINK}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="luxury-button-primary flex items-center gap-3 w-full sm:w-auto justify-center"
                >
                  <Phone size={14} />
                  <span>Commander</span>
                </motion.a>
                <motion.a
                  href="#products"
                  className="group flex items-center gap-3 text-brand-cream text-[10px] uppercase tracking-[0.3em] font-bold"
                >
                  Nos Collections
                  <div className="relative">
                    <ChevronRight size={16} className="text-brand-caramel transition-transform duration-500 group-hover:translate-x-1" />
                    <motion.div
                      className="absolute inset-0 bg-brand-caramel/20 blur-md rounded-full"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Decor Element */}
        <div className="hidden lg:flex lg:col-span-1 justify-end">
           <motion.div
            style={{ y: y1 }}
            className="w-12 h-64 border-l border-brand-caramel/10 flex flex-col justify-end p-4"
          >
            <span className="vertical-text text-[8px] uppercase tracking-[0.3em] text-brand-cream/20">Scroll to explore</span>
          </motion.div>
        </div>
      </div>

      {/* Floating Hero Image Placeholder / Abstract Shape */}
      <motion.div
        style={{ y: y2, opacity: shouldReduceMotion ? 0.3 : opacity }}
        className="absolute top-1/2 right-0 -translate-y-1/2 w-1/3 h-2/3 pointer-events-none hidden xl:block"
      >
        <div className="relative w-full h-full">
           <div className="absolute inset-0 bg-gradient-to-l from-luxury-black via-transparent to-transparent z-10" />
           <motion.img
              src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=1200"
              alt="Luxury Dessert"
              className="w-full h-full object-cover object-center opacity-30 grayscale hover:grayscale-0 transition-all duration-1000"
           />
           <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-brand-caramel/40 to-transparent" />
           <div className="absolute bottom-1/3 left-0 w-2/3 h-px bg-gradient-to-r from-brand-caramel/20 to-transparent" />
        </div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] uppercase tracking-[0.5em] text-brand-cream/30">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-brand-caramel to-transparent overflow-hidden">
          <motion.div
            animate={{ y: [0, 64, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-1/2 bg-brand-cream/40"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
