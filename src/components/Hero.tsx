import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Static particle data to satisfy linting
  const particles = [
    { id: 0, x: 15, duration: 12, delay: 1, top: '10%', left: '20%' },
    { id: 1, x: -10, duration: 15, delay: 2, top: '40%', left: '80%' },
    { id: 2, x: 20, duration: 18, delay: 0.5, top: '70%', left: '15%' },
    { id: 3, x: -15, duration: 10, delay: 3, top: '25%', left: '60%' },
    { id: 4, x: 5, duration: 14, delay: 1.5, top: '85%', left: '50%' },
    { id: 5, x: -25, duration: 16, delay: 4, top: '60%', left: '35%' },
  ];

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden luxury-gradient-bg">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-brand-caramel/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-[10%] -right-[10%] w-[70%] h-[70%] bg-brand-cocoa/40 rounded-full blur-[150px]"
        />

        {/* Floating Particles */}
        {!shouldReduceMotion && particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              y: [0, -100, 0],
              x: [0, particle.x, 0]
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay
            }}
            className="absolute w-1 h-1 bg-brand-caramel rounded-full blur-sm"
            style={{
              top: particle.top,
              left: particle.left,
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ y: y1, opacity }}
        className="relative z-10 luxury-container text-center pt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <span className="inline-block text-brand-caramel tracking-[0.4em] uppercase text-[10px] md:text-xs mb-6 font-semibold bg-brand-caramel/5 px-4 py-2 rounded-full border border-brand-caramel/10">
            Maison de douceurs · Rabat & Témara
          </span>
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif text-brand-cream leading-[1.05] mb-8 tracking-tight">
            L'Élégance de la <br />
            <span className="italic text-brand-caramel text-glow">Haute Sucrerie</span>
          </h1>
          <p className="max-w-2xl mx-auto text-brand-cream/60 text-lg md:text-2xl font-light mb-14 leading-relaxed px-4">
            Découvrez l'harmonie parfaite entre tradition marocaine et modernité.
            Des créations artisanales conçues pour les palais les plus exigeants.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 px-4">
            <motion.a
              href="https://wa.me/212600000000"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-3 w-full sm:w-auto justify-center group"
            >
              <MessageCircle size={18} className="group-hover:rotate-12 transition-transform" />
              <span>Commander via WhatsApp</span>
            </motion.a>
            <motion.a
              href="#products"
              whileHover={{ x: 5 }}
              className="group text-brand-cream/80 hover:text-brand-cream flex items-center gap-3 font-medium tracking-[0.2em] uppercase text-[10px] transition-colors"
            >
              Explorer la Collection
              <div className="relative flex items-center justify-center">
                <ArrowRight size={16} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
                <motion.div
                  layoutId="underline"
                  className="absolute -bottom-1 left-0 w-0 h-px bg-brand-caramel transition-all group-hover:w-full"
                />
              </div>
            </motion.a>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-brand-caramel/60 font-medium">Découvrir</span>
        <div className="w-px h-16 bg-gradient-to-b from-brand-caramel/60 via-brand-caramel/20 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 64] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-brand-caramel to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
