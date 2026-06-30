import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { NAV_LINKS, WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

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
        'fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 md:px-12',
        isScrolled ? 'py-4 bg-luxury-black/80 backdrop-blur-xl border-b border-white/5' : 'py-8 bg-transparent'
      )}
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: LUXURY_EASE }}
          className="flex items-center"
        >
          <a href="#" className="flex flex-col">
            <span className="text-xl md:text-2xl font-serif font-bold tracking-[-0.05em] text-brand-cream leading-none">
              ZEY'S
            </span>
            <span className="text-[10px] tracking-[0.4em] text-brand-caramel font-medium uppercase mt-1 leading-none">
              Sweetness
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
              transition={{ delay: 0.1 + i * 0.1, duration: 0.8, ease: LUXURY_EASE }}
              className="text-[10px] uppercase tracking-[0.25em] text-brand-cream/60 hover:text-brand-caramel transition-colors duration-300 font-medium"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href={WHATSAPP_LINK}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: LUXURY_EASE }}
            className="px-8 py-3 bg-brand-caramel text-luxury-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-rose transition-all duration-500 rounded-sm"
          >
            Commander
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-cream p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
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
            className="absolute top-full left-0 w-full bg-luxury-black/95 border-b border-white/5 backdrop-blur-2xl md:hidden overflow-hidden"
          >
            <div className="flex flex-col items-center gap-8 py-16 px-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif text-brand-cream hover:text-brand-caramel transition-colors italic"
                >
                  {link.name}
                </a>
              ))}
              <a
                href={WHATSAPP_LINK}
                className="w-full max-w-xs py-4 bg-brand-caramel text-luxury-black text-center font-bold text-xs uppercase tracking-[0.2em] rounded-sm"
              >
                Commander maintenant
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
