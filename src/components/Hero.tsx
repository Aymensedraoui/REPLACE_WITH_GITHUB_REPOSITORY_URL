import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, Phone } from 'lucide-react';
import { LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Background Layer */}
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y: y1 }} className="relative h-full w-full">
          <img
            src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Dessert Background"
            className="h-full w-full object-cover scale-110 brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/60 via-transparent to-luxury-black" />
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-transparent to-luxury-black opacity-40" />
        </motion.div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-[10%] w-64 h-64 bg-brand-caramel/5 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            y: [0, 40, 0],
            rotate: [0, -10, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 left-[5%] w-96 h-96 bg-brand-cocoa/10 rounded-full blur-[120px]"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
            className="mb-8"
          >
            <span className="inline-block text-brand-caramel tracking-[0.5em] uppercase text-[10px] font-bold mb-4">
              Maison de douceurs · Rabat & Témara
            </span>
            <div className="h-px w-12 bg-brand-caramel/30 mx-auto" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.3, ease: LUXURY_EASE }}
            className="relative"
          >
            <h1 className="text-6xl md:text-[120px] font-serif text-brand-cream leading-[0.9] mb-8 tracking-tighter">
              <span className="block overflow-hidden h-[1.1em]">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, delay: 0.5, ease: LUXURY_EASE }}
                  className="block"
                >
                  L'Émotion
                </motion.span>
              </span>
              <span className="block italic text-brand-caramel overflow-hidden h-[1.1em]">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, delay: 0.7, ease: LUXURY_EASE }}
                  className="block"
                >
                  du Goût
                </motion.span>
              </span>
            </h1>

            {/* Background Text Stroke */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[150px] md:text-[300px] font-serif text-stroke opacity-10 select-none pointer-events-none z-[-1] whitespace-nowrap">
              SWEETNESS
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: LUXURY_EASE }}
            className="max-w-xl text-brand-cream/60 text-lg md:text-xl font-light mb-12 leading-relaxed"
          >
            L'excellence de la pâtisserie artisanale marocaine. Nos créations sont des bijoux gustatifs, façonnés à la main pour l'émerveillement des sens.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: LUXURY_EASE }}
            className="flex flex-col sm:flex-row items-center gap-8"
          >
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-4 group"
            >
              <Phone size={16} />
              <span>Commander sur WhatsApp</span>
            </motion.a>
            <motion.a
              href="#products"
              whileHover={{ x: 5 }}
              className="group text-brand-cream flex items-center gap-3 text-xs uppercase tracking-ultra-wide font-bold transition-colors hover:text-brand-caramel"
            >
              Voir la collection
              <ChevronRight size={16} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Side Label */}
      <div className="absolute left-12 bottom-24 hidden lg:block overflow-hidden h-48 w-6">
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: LUXURY_EASE }}
          className="vertical-text text-[10px] uppercase tracking-ultra-wide text-brand-caramel/40 font-bold whitespace-nowrap"
        >
          Artisanal · Tradition · Excellence
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/30">Découvrir</span>
        <div className="w-px h-16 bg-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-brand-caramel animate-scroll-down" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
