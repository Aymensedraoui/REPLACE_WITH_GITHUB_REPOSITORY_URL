import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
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
        'fixed top-0 left-0 w-full z-[100] transition-all duration-700 ease-luxury px-6 md:px-12 py-6',
        isScrolled ? 'bg-luxury-black/60 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent'
      )}
    >
      <div className="max-w-[1800px] mx-auto flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="relative z-[110]"
        >
          <a href="/" className="group flex flex-col">
            <span className="text-xl md:text-2xl font-serif font-bold tracking-[-0.03em] text-brand-cream leading-none">
              ZEY'S <span className="text-brand-caramel italic ml-1">Sweetness</span>
            </span>
            <span className="text-[8px] uppercase tracking-[0.4em] text-brand-caramel/60 mt-1 transition-opacity group-hover:opacity-100 opacity-0 md:opacity-0">
              Maison de douceurs
            </span>
          </a>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-8">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: LUXURY_EASE }}
                className="text-[10px] uppercase tracking-[0.25em] text-brand-cream/60 hover:text-brand-caramel transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-caramel transition-all duration-500 group-hover:w-full" />
              </motion.a>
            ))}
          </div>

          <motion.a
            href={WHATSAPP_LINK}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: LUXURY_EASE }}
            className="px-6 py-2 border border-brand-caramel/30 text-brand-caramel text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-brand-caramel hover:text-luxury-black transition-all duration-500"
          >
            Conciergerie
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center relative z-[110]">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-cream p-2 transition-transform active:scale-90"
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
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            className="fixed inset-0 bg-luxury-black/95 z-[105] flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-12 p-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: LUXURY_EASE }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-serif text-brand-cream hover:text-brand-caramel transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href={WHATSAPP_LINK}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.3, duration: 0.5, ease: LUXURY_EASE }}
                className="mt-8 px-10 py-4 bg-brand-caramel text-luxury-black font-bold uppercase tracking-[0.2em] text-xs"
              >
                Commander
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
