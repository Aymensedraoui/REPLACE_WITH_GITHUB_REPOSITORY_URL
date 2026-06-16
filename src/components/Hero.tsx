import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MessageCircle, ArrowRight, MousePointer2 } from 'lucide-react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.9]);

  return (
    <section ref={containerRef} className="relative min-h-[110vh] flex items-center justify-center overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(198,142,94,0.15),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(61,43,31,0.2),transparent_50%)]" />

        {/* Animated Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[15%] w-72 h-72 bg-brand-caramel/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -40, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-brand-cocoa/30 rounded-full blur-[120px]"
        />

        {/* Floating Brand Elements - Parallax */}
        <motion.div style={{ y: y1 }} className="absolute top-1/4 right-[5%] hidden lg:block">
          <div className="w-32 h-32 border border-brand-caramel/20 rounded-full flex items-center justify-center animate-subtle-pulse">
             <div className="w-24 h-24 border border-brand-caramel/10 rounded-full flex items-center justify-center">
                <span className="text-brand-caramel/40 text-[8px] uppercase tracking-[0.4em] font-medium rotate-90">Artisanal</span>
             </div>
          </div>
        </motion.div>

        <motion.div style={{ y: y2 }} className="absolute bottom-1/4 left-[8%] hidden lg:block">
          <div className="space-y-4">
             <div className="w-12 h-px bg-brand-caramel/40" />
             <p className="text-brand-caramel/40 text-[10px] uppercase tracking-[0.5em] vertical-text">Premium Quality</p>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          style={{ opacity, scale }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.4em' }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="inline-block text-brand-caramel uppercase text-[10px] md:text-xs mb-8 font-semibold"
          >
            Maison de douceurs · Rabat & Témara
          </motion.div>

          <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif text-brand-cream leading-[0.95] mb-10 tracking-tight">
            Handmade <br />
            <span className="italic text-brand-caramel relative">
              Cookies
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute -bottom-2 left-0 h-px bg-brand-caramel/30"
              />
            </span>
            <span className="text-2xl md:text-4xl lg:text-5xl font-light mx-4 text-brand-cream/40">&</span>
            <br className="md:hidden" />
            <span className="relative inline-block">
              Dates
              <MousePointer2 className="absolute -right-8 -top-2 text-brand-caramel/40 rotate-12 animate-bounce hidden md:block" size={24} />
            </span>
          </h1>

          <p className="max-w-xl mx-auto text-brand-cream/60 text-lg md:text-xl font-light mb-16 leading-relaxed">
            Un voyage sensoriel où l'excellence du chocolat rencontre la noblesse des dattes. Une signature gustative unique au Maroc.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <motion.a
              href="https://wa.me/212600000000"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-4 group w-full sm:w-auto justify-center"
            >
              <MessageCircle size={18} className="group-hover:rotate-12 transition-transform duration-300" />
              <span>Commander sur WhatsApp</span>
            </motion.a>

            <motion.a
              href="#products"
              whileHover={{ x: 10 }}
              className="group flex items-center gap-4 text-brand-cream/80 hover:text-brand-cream transition-all duration-300 py-4"
            >
              <span className="text-xs uppercase tracking-[0.3em] font-medium">Explorer la collection</span>
              <div className="w-8 h-px bg-brand-caramel/40 group-hover:w-12 transition-all duration-500" />
              <ArrowRight size={16} className="text-brand-caramel" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-cream/20 font-medium">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-brand-caramel/40 via-brand-caramel/10 to-transparent" />
      </motion.div>

      {/* Grain Overlay */}
      <div className="grain opacity-[0.03]" />
    </section>
  );
};

export default Hero;
