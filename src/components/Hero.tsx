import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent_70%)]" />

        <motion.div
          style={shouldReduceMotion ? {} : { y: y1 }}
          className="absolute top-[10%] left-[5%] w-[40vw] aspect-square bg-brand-caramel/5 rounded-full blur-[120px] mix-blend-screen"
        />
        <motion.div
          style={shouldReduceMotion ? {} : { y: y2 }}
          className="absolute bottom-[10%] right-[5%] w-[50vw] aspect-square bg-brand-cocoa/20 rounded-full blur-[150px] mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 10 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE }}
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{ duration: 2, ease: LUXURY_EASE }}
            className="inline-block text-brand-caramel uppercase text-[10px] md:text-xs mb-10 font-bold tracking-[0.5em]"
          >
            Maison de douceurs · Rabat & Témara
          </motion.span>

          <h1 className="text-6xl md:text-[10rem] font-serif text-brand-cream leading-[0.85] mb-12 tracking-tighter">
            L'Art du <br />
            <span className="italic text-brand-caramel ml-4 md:ml-12">Raffinement</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.5, duration: 1.5 }}
            className="max-w-2xl mx-auto text-brand-cream text-lg md:text-2xl font-light mb-16 leading-relaxed"
          >
            Une collection exclusive de cookies signatures et dattes d'exception, <br className="hidden md:block" />
            façonnés à la main pour les palais les plus exigeants.
          </motion.p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(198,142,94,0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-4 px-12 py-6 rounded-full group"
            >
              <MessageCircle size={20} className="text-luxury-black group-hover:rotate-12 transition-transform" />
              <span>Commander via WhatsApp</span>
            </motion.a>

            <motion.a
              href="#products"
              className="group flex items-center gap-4 text-brand-cream/80 text-[10px] uppercase tracking-[0.3em] font-bold py-4"
            >
              <span className="relative overflow-hidden">
                Découvrir la Collection
                <span className="absolute bottom-0 left-0 w-full h-px bg-brand-caramel/50 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </span>
              <div className="w-12 h-px bg-brand-caramel/30 group-hover:w-16 transition-all duration-700" />
              <ArrowRight size={16} className="text-brand-caramel group-hover:translate-x-2 transition-transform" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Floating Visual Cues */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-brand-cream/30 font-bold vertical-text h-20">Scroll</span>
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-16 bg-gradient-to-b from-brand-caramel/50 to-transparent"
        />
      </motion.div>

      {/* Hero Visual Accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block">
        <div className="vertical-text text-[8px] uppercase tracking-[1em] text-brand-cream/10 font-bold">
          Handcrafted in Rabat • Established 2024 • Artisanal Excellence
        </div>
      </div>
    </section>
  );
};

export default Hero;
