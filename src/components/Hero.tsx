import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, ChevronRight, Star } from 'lucide-react';
import heroImage from '../assets/hero.png';

const STARS = [...Array(6)].map((_, i) => ({
  id: i,
  top: `${20 + Math.random() * 60}%`,
  left: `${10 + Math.random() * 80}%`,
  size: 12 + Math.random() * 20,
  duration: 5 + Math.random() * 5,
  x: Math.random() * 50 - 25,
  y: Math.random() * 50 - 25,
}));

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.9]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden luxury-gradient-bg">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div
          style={{ y: y1 }}
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-caramel/10 rounded-full blur-[120px] animate-subtle-pulse"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-brand-cocoa/30 rounded-full blur-[150px] opacity-50"
        />

        {/* Floating Particles/Elements */}
        {STARS.map((star) => (
          <motion.div
            key={star.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
              x: [0, star.x, 0],
              y: [0, star.y, 0]
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.id * 0.5
            }}
            className="absolute hidden md:block"
            style={{
              top: star.top,
              left: star.left,
            }}
          >
            <Star className="text-brand-caramel/20" size={star.size} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 max-w-7xl mx-auto px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-brand-caramel/40" />
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold">
              Maison de douceurs · Rabat & Témara
            </span>
            <div className="h-px w-12 bg-brand-caramel/40" />
          </div>

          <h1 className="text-6xl md:text-[120px] font-serif text-brand-cream leading-[0.9] mb-12 tracking-tighter">
            L'Art de la <br />
            <span className="italic text-brand-caramel relative">
              Haute Douceur
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-transparent via-brand-caramel/30 to-transparent"
              />
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-brand-cream/60 text-lg md:text-2xl font-light mb-16 leading-relaxed">
            Une symphonie de saveurs où l'artisanat marocain <br className="hidden md:block" />
            rencontre l'excellence contemporaine.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <motion.a
              href="https://wa.me/212600000000"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(198,142,94,0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-4 px-10 py-5 rounded-full"
            >
              <Phone size={18} />
              <span>Commander sur WhatsApp</span>
            </motion.a>
            <motion.a
              href="#products"
              whileHover={{ x: 10 }}
              className="group text-brand-cream flex items-center gap-3 font-medium tracking-widest uppercase text-xs"
            >
              Découvrir la collection
              <div className="w-10 h-px bg-brand-caramel/40 group-hover:w-16 transition-all duration-500" />
              <ChevronRight size={18} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
            </motion.a>
          </div>
        </motion.div>
      </motion.div>

      {/* Hero Product Preview Floating */}
      <div className="absolute inset-0 pointer-events-none z-5 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: 100, rotate: 10 }}
          animate={{ opacity: 0.15, x: 0, rotate: -5 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute right-[-5%] top-[20%] w-[400px] h-[400px] hidden xl:block"
        >
          <img src={heroImage} alt="" className="w-full h-full object-contain filter grayscale brightness-50" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-cream/30">Défiler</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-brand-caramel to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 80] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-brand-cream shadow-[0_0_10px_#fff]"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
