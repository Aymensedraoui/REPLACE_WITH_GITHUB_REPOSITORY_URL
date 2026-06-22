import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MessageCircle, ChevronRight } from 'lucide-react';
import { WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

const heroImg = "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=1200";

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -50]);
  const y2 = useTransform(scrollY, [0, 500], [0, 50]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-transparent to-luxury-black opacity-60" />

        {/* Animated Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, 30, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-brand-caramel/10 rounded-full blur-[140px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.3, 0.15],
            x: [0, -40, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-20 -right-20 w-[700px] h-[700px] bg-brand-cocoa/40 rounded-full blur-[160px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: LUXURY_EASE }}
          style={{ y: y1 }}
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="inline-block text-brand-caramel tracking-[0.4em] uppercase text-[10px] md:text-xs mb-8 font-semibold"
          >
            Maison de douceurs · Rabat & Témara
          </motion.span>

          <h1 className="text-6xl md:text-8xl lg:text-[100px] font-serif text-brand-cream leading-[0.95] mb-10 tracking-tight">
            L'Émotion <br />
            <span className="italic text-brand-caramel relative">
              Artisanale
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1.2, duration: 1, ease: LUXURY_EASE }}
                className="absolute -bottom-2 left-0 h-[1px] bg-brand-caramel/30"
              />
            </span>
          </h1>

          <p className="max-w-lg text-brand-cream/60 text-lg md:text-xl font-light mb-14 leading-relaxed">
            Découvrez l'excellence de nos Signature Cookies et Dattes Farcies.
            Une fusion audacieuse entre tradition marocaine et luxe contemporain.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-10">
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-3 px-10 py-5 rounded-none"
            >
              <MessageCircle size={20} />
              <span className="uppercase tracking-[0.2em] text-[10px] font-bold">Commander</span>
            </motion.a>

            <motion.a
              href="#products"
              whileHover={{ x: 8 }}
              className="group text-brand-cream flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-semibold"
            >
              Voir la collection
              <div className="w-12 h-px bg-brand-caramel/40 transition-all duration-500 group-hover:w-16 group-hover:bg-brand-caramel" />
              <ChevronRight size={16} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.8, ease: LUXURY_EASE }}
          style={{ y: y2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 w-full aspect-square">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-caramel/20 to-transparent rounded-full blur-[100px] animate-subtle-pulse" />
            <img
              src={heroImg}
              alt="Luxury Sweets"
              className="w-full h-full object-contain relative z-20 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            />

            {/* Floating Decorative Elements */}
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-32 h-32 border border-brand-caramel/10 rounded-full flex items-center justify-center backdrop-blur-sm"
            >
              <span className="vertical-text text-[8px] uppercase tracking-[0.4em] text-brand-caramel/40">Premium Quality</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] uppercase tracking-[0.5em] text-brand-cream/30 vertical-text h-20">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-brand-caramel/50 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
