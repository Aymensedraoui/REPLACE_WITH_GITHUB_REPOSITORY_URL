import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram } from 'lucide-react';
import { cn } from '../lib/utils';
import { LUXURY_EASE, WHATSAPP_LINK, NAV_LINKS } from '../lib/constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-[100] transition-all duration-700 ease-in-out px-6 md:px-12',
        isScrolled ? 'py-4 bg-luxury-black/90 backdrop-blur-xl border-b border-white/5' : 'py-8 bg-transparent'
      )}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="w-10 h-10 bg-brand-caramel flex items-center justify-center text-luxury-black font-serif text-xl font-bold transition-transform duration-500 group-hover:rotate-[360deg]">
            Z
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="text-xl font-serif font-bold tracking-tight text-brand-cream">
              ZEY'S
            </span>
            <span className="text-[10px] tracking-ultra-wide text-brand-caramel uppercase font-medium">
              Sweetness
            </span>
          </div>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {NAV_LINKS.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: LUXURY_EASE }}
              className="text-[10px] uppercase tracking-ultra-wide text-brand-cream/60 hover:text-brand-caramel transition-colors duration-300 font-medium"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: LUXURY_EASE }}
            className="flex items-center gap-6 pl-6 border-l border-white/10"
          >
            <a href="#" className="text-brand-cream/60 hover:text-brand-caramel transition-colors">
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a
              href={WHATSAPP_LINK}
              className="luxury-button-primary !py-2.5 !px-6 text-[10px]"
            >
              Commander
            </a>
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-6">
          <a href={WHATSAPP_LINK} className="text-brand-caramel font-bold text-[10px] uppercase tracking-widest border-b border-brand-caramel pb-0.5">
            Commander
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-cream p-2 -mr-2"
          >
            {isMobileMenuOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            className="absolute top-full left-0 w-full bg-luxury-dark border-b border-white/5 md:hidden"
          >
            <div className="flex flex-col p-12 gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-serif text-brand-cream hover:text-brand-caramel transition-colors flex items-center justify-between group"
                >
                  <span>{link.name}</span>
                  <div className="w-12 h-px bg-brand-caramel/20 group-hover:w-24 transition-all duration-500" />
                </motion.a>
              ))}
              <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2 text-brand-cream/60 text-xs uppercase tracking-widest">
                  <Instagram size={16} />
                  Instagram
                </a>
                <span className="text-[10px] text-brand-cream/30 uppercase tracking-widest italic">
                  Maison de douceurs
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
