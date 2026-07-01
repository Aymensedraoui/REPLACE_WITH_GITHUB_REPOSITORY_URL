import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ChevronRight, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          style={{ y: shouldReduceMotion ? 0 : y1 }}
          className="absolute top-[15%] left-[10%] w-[40vw] h-[40vw] bg-brand-caramel/10 rounded-full blur-[120px] animate-subtle-pulse"
        />
        <motion.div
          style={{ y: shouldReduceMotion ? 0 : y2 }}
          className="absolute bottom-[10%] right-[5%] w-[50vw] h-[50vw] bg-brand-cocoa/20 rounded-full blur-[150px] animate-subtle-pulse"
        />

        {/* Floating Accent Elements */}
        <motion.div
          animate={shouldReduceMotion ? {} : {
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-32 h-32 border border-brand-caramel/20 rounded-full flex items-center justify-center hidden md:flex"
        >
          <div className="w-1 h-1 bg-brand-caramel rounded-full" />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Content */}
          <div className="lg:col-span-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="w-12 h-px bg-brand-caramel" />
                <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold">
                  Maison de douceurs · Rabat & Témara
                </span>
              </div>

              <h1 className="text-6xl md:text-[120px] font-serif text-brand-cream leading-[0.9] mb-12 tracking-tighter">
                L'Art du <br />
                <span className="italic text-brand-caramel ml-4 md:ml-12">Handcrafted</span> <br />
                <span className="relative">
                  Plaisir
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 1, duration: 1.5, ease: LUXURY_EASE }}
                    className="absolute -bottom-4 left-0 h-1 bg-gradient-to-r from-brand-caramel to-transparent"
                  />
                </span>
              </h1>

              <p className="max-w-xl text-brand-cream/60 text-lg md:text-xl font-light mb-16 leading-relaxed">
                Explorez une collection exclusive où chaque bouchée raconte une histoire d'élégance marocaine et de gourmandise absolue.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-8">
                <motion.a
                  href={WHATSAPP_LINK}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className="luxury-button-primary flex items-center gap-4 w-full sm:w-auto justify-center group"
                >
                  <MessageCircle size={20} className="group-hover:rotate-12 transition-transform" />
                  <span>Commander maintenant</span>
                </motion.a>

                <motion.a
                  href="#products"
                  className="group text-brand-cream flex items-center gap-3 font-medium tracking-[0.2em] text-xs uppercase"
                >
                  Nos Créations
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-caramel group-hover:border-brand-caramel transition-all duration-500">
                    <ChevronRight size={18} className="text-brand-caramel group-hover:text-luxury-black transition-colors" />
                  </div>
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Side Visual - Editorial Style */}
          <div className="lg:col-span-4 hidden lg:block relative">
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: LUXURY_EASE }}
              className="relative aspect-[3/4] rounded-full overflow-hidden border border-white/10"
            >
              <motion.img
                style={{ scale: shouldReduceMotion ? 1 : 1.2 }}
                animate={shouldReduceMotion ? {} : {
                  scale: [1.2, 1.3, 1.2],
                  rotate: [0, 2, 0]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800"
                className="w-full h-full object-cover grayscale-[20%] brightness-75"
                alt="Luxury Cookies"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-60" />
            </motion.div>

            {/* Vertical Editorial Text */}
            <div className="absolute -right-8 top-1/2 -translate-y-1/2">
              <span className="vertical-text text-[10px] uppercase tracking-[0.5em] text-brand-caramel/40 font-bold">
                EST. 2024 — COLLECTION PRIVÉE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-cream/30">Scroll</span>
        <div className="w-px h-20 bg-gradient-to-b from-brand-caramel to-transparent relative overflow-hidden">
          {!shouldReduceMotion && (
            <motion.div
              animate={{ y: [0, 80] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-white/40"
            />
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
