import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,142,94,0.08),transparent_70%)]" />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-caramel/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-cocoa/30 rounded-full blur-[150px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-brand-caramel tracking-[0.3em] uppercase text-xs mb-6 font-medium">
            Maison de douceurs · Rabat & Témara
          </span>
          <h1 className="text-5xl md:text-8xl font-serif text-brand-cream leading-[1.1] mb-8">
            L'Art de la <br />
            <span className="italic text-brand-caramel">Haute Pâtisserie</span>
          </h1>
          <p className="max-w-2xl mx-auto text-brand-cream/60 text-lg md:text-xl font-light mb-12 leading-relaxed">
            Experience the pinnacle of artisanal Moroccan sweets. <br className="hidden md:block" />
            Handcrafted Signature Cookies and exquisite Stuffed Dates made for the refined palate.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.a
              href="https://wa.me/212600000000"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary flex items-center gap-3 w-full md:w-auto justify-center"
            >
              <Phone size={18} />
              <span>Commandez sur WhatsApp</span>
            </motion.a>
            <motion.a
              href="#products"
              whileHover={{ x: 5 }}
              className="group text-brand-cream flex items-center gap-2 font-medium tracking-wide"
            >
              Découvrir nos créations
              <ChevronRight size={18} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements/Visual Cues */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-brand-caramel to-transparent"
        />
      </div>
    </section>
  );
};

export default Hero;
