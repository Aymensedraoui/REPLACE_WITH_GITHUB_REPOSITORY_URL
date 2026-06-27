import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { WHATSAPP_LINK, NAV_LINKS, LUXURY_EASE } from '../lib/constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 py-6 md:px-12',
        isScrolled ? 'bg-luxury-black/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent'
      )}
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        <motion.a
          href="/"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="flex items-center gap-3 group"
        >
          <div className="relative">
            <span className="text-2xl md:text-3xl font-serif font-bold tracking-tighter text-brand-cream transition-colors duration-500">
              ZEY'S <span className="text-brand-caramel italic font-normal">Sweetness</span>
            </span>
            <div className="absolute -bottom-1 left-0 w-0 h-px bg-brand-caramel group-hover:w-full transition-all duration-700 ease-out" />
          </div>
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {NAV_LINKS.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.8, ease: LUXURY_EASE }}
              className="relative text-[10px] uppercase tracking-[0.3em] text-brand-cream/60 hover:text-brand-caramel transition-colors duration-500 group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-caramel group-hover:w-full transition-all duration-500" />
            </motion.a>
          ))}
          <motion.a
            href={WHATSAPP_LINK}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: LUXURY_EASE }}
            className="px-8 py-3 bg-brand-caramel text-luxury-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-rose transition-all duration-500 hover:shadow-[0_0_20px_rgba(198,142,94,0.3)]"
          >
            Commander
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center">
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
            className="absolute top-full left-0 w-full bg-luxury-black/95 backdrop-blur-2xl border-b border-white/5 md:hidden"
          >
            <div className="flex flex-col gap-8 p-12 items-center text-center">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif text-brand-cream hover:text-brand-caramel transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href={WHATSAPP_LINK}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-full py-5 bg-brand-caramel text-luxury-black text-[10px] font-bold uppercase tracking-[0.3em]"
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
