import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent_70%)]" />

        {/* Animated Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-brand-caramel/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -50, 0],
            y: [0, -40, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-20 -right-20 w-[700px] h-[700px] bg-brand-cocoa/30 rounded-full blur-[150px]"
        />

        {/* Parallax Floating Particles */}
        <motion.div style={{ y: y1 }} className="absolute top-1/3 right-1/4 w-2 h-2 bg-brand-caramel/40 rounded-full blur-sm" />
        <motion.div style={{ y: y2 }} className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-brand-rose/30 rounded-full blur-md" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              className="inline-block text-brand-caramel tracking-[0.4em] uppercase text-[10px] md:text-xs mb-8 font-semibold"
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ duration: 1.5, delay: 0.2 }}
            >
              Maison de douceurs · Rabat & Témara
            </motion.span>

            <h1 className="hero-heading mb-10">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  L'Art du
                </motion.span>
              </span>
              <span className="block overflow-hidden -mt-2 md:-mt-6">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="block italic text-brand-caramel font-normal"
                >
                  Raffinement
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="max-w-2xl mx-auto text-brand-cream/60 text-lg md:text-xl font-light mb-14 leading-relaxed editorial-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 1 }}
            >
              Découvrez l'excellence de la pâtisserie artisanale marocaine.
              Des cookies signatures et dattes farcies d'exception, confectionnés pour les palais les plus exigeants.
            </motion.p>

            <motion.div
              className="flex flex-col md:flex-row items-center justify-center gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              <motion.a
                href="https://wa.me/212600000000"
                whileHover={{ scale: 1.02, backgroundColor: "#F5EFE6" }}
                whileTap={{ scale: 0.98 }}
                className="luxury-button-primary flex items-center gap-4 w-full md:w-auto justify-center min-w-[240px]"
              >
                <Phone size={16} />
                <span>Commander sur WhatsApp</span>
              </motion.a>

              <motion.a
                href="#products"
                whileHover={{ x: 5 }}
                className="group flex items-center gap-3 text-brand-cream text-[10px] uppercase tracking-[0.3em] font-bold"
              >
                Découvrir la Collection
                <div className="w-10 h-px bg-brand-caramel transition-all duration-500 group-hover:w-16" />
                <ArrowRight size={16} className="text-brand-caramel" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] uppercase tracking-[0.4em] text-brand-caramel/60">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-brand-caramel/60 via-brand-caramel/20 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-brand-cream/40 blur-[1px]"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
