import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collections', href: '#products' },
    { name: 'Héritage', href: '#story' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 py-8',
        isScrolled ? 'bg-luxury-black/80 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-brand-caramel flex items-center justify-center text-luxury-black font-serif font-bold text-xl group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-brand-caramel/20">
            Z
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-serif font-bold tracking-tight text-brand-cream leading-none">
              ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
            </span>
            <span className="text-[8px] uppercase tracking-[0.4em] text-brand-caramel/60 font-semibold">Maison de Douceurs</span>
          </div>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="text-[10px] uppercase tracking-[0.3em] font-semibold text-brand-cream/60 hover:text-brand-caramel transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-px bg-brand-caramel transition-all duration-500 group-hover:w-full" />
            </motion.a>
          ))}
          <div className="flex items-center gap-6 border-l border-white/10 pl-12">
            <motion.a
              href="#"
              whileHover={{ y: -2 }}
              className="text-brand-cream/40 hover:text-brand-caramel transition-colors"
            >
              <Instagram size={18} />
            </motion.a>
            <motion.a
              href="https://wa.me/212600000000"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 bg-brand-caramel/10 border border-brand-caramel/30 text-brand-caramel text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-caramel hover:text-luxury-black transition-all duration-500 flex items-center gap-2"
            >
              <MessageCircle size={14} />
              WhatsApp
            </motion.a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-10 h-10 flex items-center justify-center text-brand-cream"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-0 left-0 w-full h-screen bg-luxury-black/95 backdrop-blur-2xl z-[60] flex flex-col p-12 md:hidden"
          >
            <div className="flex justify-between items-center mb-16">
               <span className="text-xl font-serif font-bold text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-brand-cream"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-serif text-brand-cream hover:text-brand-caramel transition-colors italic"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto space-y-8">
              <div className="w-full h-px bg-white/10" />
              <div className="flex justify-between items-center">
                <div className="flex gap-6">
                  <Instagram className="text-brand-caramel" />
                </div>
                <a
                  href="https://wa.me/212600000000"
                  className="px-8 py-4 bg-brand-caramel text-luxury-black font-bold uppercase tracking-widest text-xs"
                >
                  Commander
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
