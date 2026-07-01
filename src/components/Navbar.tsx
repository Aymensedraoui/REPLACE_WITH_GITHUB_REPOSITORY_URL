import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { NAV_LINKS, WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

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

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-[100] transition-all duration-700 px-6 py-6 md:px-12',
        isScrolled ? 'py-4' : 'py-8'
      )}
    >
      <div className={cn(
        "max-w-[1400px] mx-auto flex items-center justify-between transition-all duration-700 p-4 rounded-2xl",
        isScrolled ? "bg-luxury-dark/80 backdrop-blur-xl border border-white/10 shadow-2xl" : "bg-transparent"
      )}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="flex items-center gap-2"
        >
          <a href="/" className="group flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-caramel rounded-full flex items-center justify-center group-hover:rotate-[360deg] transition-transform duration-1000">
              <span className="text-luxury-black font-serif font-bold text-xl">Z</span>
            </div>
            <span className="text-xl font-serif tracking-[0.2em] text-brand-cream hidden sm:block">
              ZEY'S <span className="text-brand-caramel italic">SWEETNESS</span>
            </span>
          </a>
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
              className="text-[11px] uppercase tracking-[0.3em] text-brand-cream/60 hover:text-brand-caramel transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-caramel transition-all duration-500 group-hover:w-full" />
            </motion.a>
          ))}
          <motion.a
            href={WHATSAPP_LINK}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: LUXURY_EASE }}
            className="flex items-center gap-2 px-6 py-2.5 bg-brand-caramel text-luxury-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-rose transition-all hover:px-8 group"
          >
            <MessageCircle size={14} className="group-hover:scale-110 transition-transform" />
            Commander
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-cream p-2 hover:text-brand-caramel transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            className="fixed inset-0 z-[90] md:hidden bg-luxury-black/95 backdrop-blur-2xl flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-12 p-8 text-center">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-serif text-brand-cream hover:text-brand-caramel transition-colors italic"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                href={WHATSAPP_LINK}
                className="mt-8 px-12 py-4 bg-brand-caramel text-luxury-black font-bold uppercase tracking-widest text-sm"
              >
                Commander maintenant
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
