import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Smartphone, Play } from 'lucide-react';
import { LUXURY_EASE } from '../lib/constants';
import heroImage from '../assets/hero.png';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <section className="relative min-h-[110vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div
          style={shouldReduceMotion ? {} : { y: y1, scale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/20 via-luxury-black/40 to-luxury-black z-10" />
          <img
            src={heroImage}
            alt="Luxury Dessert Background"
            className="w-full h-full object-cover object-center opacity-40 scale-110"
          />
        </motion.div>

        {/* Floating Light Orbs */}
        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.15, 0.3, 0.15],
                x: [0, 50, 0],
                y: [0, -30, 0]
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-brand-caramel/20 rounded-full blur-[140px]"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.1, 0.2, 0.1],
                x: [0, -40, 0],
                y: [0, 50, 0]
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-20 -right-20 w-[700px] h-[700px] bg-brand-cocoa/40 rounded-full blur-[160px]"
            />
          </>
        )}
      </div>

      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 50 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.5 : 1.5, ease: LUXURY_EASE }}
            className="relative"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80px" }}
              transition={{ delay: 0.5, duration: 1, ease: LUXURY_EASE }}
              className="h-px bg-brand-caramel mb-8"
            />

            <span className="inline-block text-brand-caramel tracking-[0.4em] uppercase text-[10px] md:text-xs mb-6 font-bold">
              Maison de douceurs · Rabat & Témara
            </span>

            <h1 className="text-6xl md:text-[120px] font-serif text-brand-cream leading-[0.9] mb-10 tracking-tighter">
              L'Émotion du <br />
              <span className="italic text-brand-caramel relative inline-block">
                Goût Pur
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: shouldReduceMotion ? 0.5 : 1.5, ease: LUXURY_EASE }}
                  className="absolute -bottom-2 left-0 w-full h-[2px] bg-brand-caramel/30 origin-left"
                />
              </span>
            </h1>

            <p className="max-w-xl text-brand-cream/60 text-lg md:text-xl font-light mb-14 leading-relaxed tracking-wide">
              Découvrez l'excellence de la pâtisserie artisanale marocaine.
              Des créations exclusives façonnées à la main pour les palais les plus exigeants.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-8">
              <motion.a
                href="https://wa.me/212600000000"
                whileHover={{ scale: 1.02, backgroundColor: '#D4A373' }}
                whileTap={{ scale: 0.98 }}
                className="luxury-button-primary flex items-center gap-4 w-full sm:w-auto justify-center group"
              >
                <Smartphone size={16} className="group-hover:rotate-12 transition-transform duration-500" />
                <span>Commander l'Exception</span>
              </motion.a>

              <motion.a
                href="#products"
                whileHover={{ x: 10 }}
                className="group text-brand-cream flex items-center gap-4 text-xs uppercase tracking-[0.3em] font-bold"
              >
                <div className="w-10 h-10 rounded-full border border-brand-caramel/30 flex items-center justify-center group-hover:bg-brand-caramel/10 transition-all duration-500">
                  <Play size={12} className="fill-brand-caramel text-brand-caramel ml-0.5" />
                </div>
                Explorer la Collection
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Side Editorial Text */}
        <div className="hidden lg:block lg:col-span-4 justify-self-end">
          <motion.div
            style={shouldReduceMotion ? {} : { y: y2 }}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 30 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.5 : 1.5, ease: LUXURY_EASE, delay: 0.5 }}
            className="flex items-center gap-8"
          >
            <div className="vertical-text text-[10px] uppercase tracking-[0.5em] text-brand-caramel/40 font-bold h-64 flex items-center justify-between border-r border-brand-caramel/20 pr-8">
              <span>Édition Limitée</span>
              <div className="w-px h-20 bg-brand-caramel/20" />
              <span>Fait Main à Rabat</span>
            </div>

            <div className="space-y-12">
              <div className="space-y-2">
                <h4 className="text-brand-cream font-serif italic text-2xl">Signature</h4>
                <p className="text-brand-cream/40 text-[10px] uppercase tracking-widest leading-loose max-w-[150px]">
                  Chaque ingrédient est sélectionné pour sa pureté et son origine d'exception.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-brand-cream font-serif italic text-2xl">Héritage</h4>
                <p className="text-brand-cream/40 text-[10px] uppercase tracking-widest leading-loose max-w-[150px]">
                  Un savoir-faire ancestral réinterprété avec une vision contemporaine du luxe.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        style={shouldReduceMotion ? {} : { opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-caramel/60 font-bold">Défiler</span>
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-16 bg-gradient-to-b from-brand-caramel to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
