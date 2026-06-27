import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-10">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.12),transparent_70%)]" />

        {/* Animated Background Blobs */}
        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2],
                x: [0, 50, 0],
                y: [0, -30, 0],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-brand-caramel/10 rounded-full blur-[150px]"
            />
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.1, 0.3, 0.1],
                x: [0, -40, 0],
                y: [0, 50, 0],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-cocoa/40 rounded-full blur-[150px]"
            />
          </>
        )}
      </div>

      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Vertical Text (Desktop Only) */}
        <div className="hidden lg:block lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: LUXURY_EASE }}
            className="flex flex-col items-center gap-12"
          >
            <span className="vertical-text text-[10px] uppercase tracking-[0.5em] text-brand-caramel/60 font-medium">
              Artisanat Marocain
            </span>
            <div className="w-px h-24 bg-gradient-to-b from-brand-caramel/60 to-transparent" />
          </motion.div>
        </div>

        {/* Center Column: Main Content */}
        <div className="lg:col-span-6 space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
          >
            <span className="inline-block text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-6 font-bold">
              Maison de douceurs · Rabat
            </span>
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-serif text-brand-cream leading-[0.9] mb-8">
              Signature <br />
              <span className="italic text-brand-caramel font-normal">Cookies</span>
              <span className="block text-4xl md:text-6xl xl:text-7xl mt-2">& Dates Farcies</span>
            </h1>
            <p className="max-w-xl text-brand-cream/60 text-lg md:text-xl font-light mb-12 leading-relaxed">
              Experience the pinnacle of handcrafted Moroccan excellence.
              Our creations are a symphony of premium ingredients and ancestral heritage,
              reimagined for the modern connoisseur.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-8">
              <motion.a
                href={WHATSAPP_LINK}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="luxury-button-primary flex items-center justify-center gap-4 w-full sm:w-auto"
              >
                <span>Commander l'Exception</span>
              </motion.a>
              <motion.a
                href="#products"
                whileHover={{ x: 10 }}
                className="group flex items-center gap-4 text-brand-cream font-medium tracking-[0.2em] text-[10px] uppercase transition-all"
              >
                Découvrir la Collection
                <ArrowRight size={16} className="text-brand-caramel transition-transform group-hover:translate-x-2" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Featured Image / Decorative Element */}
        <div className="lg:col-span-5 relative hidden lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.8, ease: LUXURY_EASE }}
            className="relative aspect-[4/5] w-full max-w-[500px] ml-auto overflow-hidden glass-card p-4 group"
          >
            <div className="relative w-full h-full overflow-hidden">
              <motion.img
                src="https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=1200"
                alt="Signature Cookie Luxury Presentation"
                className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2000ms] ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-luxury-black/40 to-transparent" />
            </div>

            {/* Floating Detail Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 bg-luxury-dark/90 backdrop-blur-xl border border-white/10 p-8 max-w-[200px]"
            >
              <p className="text-[10px] uppercase tracking-widest text-brand-caramel mb-2 font-bold">Best Seller</p>
              <p className="font-serif text-brand-cream italic">"Une expérience sensorielle unique à Rabat."</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-cream/30">Scroll</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-brand-caramel to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
