import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { cn } from '../lib/utils';
import { NAV_LINKS, LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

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
        'fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 py-6',
        isScrolled ? 'bg-luxury-black/40 backdrop-blur-2xl border-b border-white/5 py-4' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: LUXURY_EASE }}
          className="flex items-center gap-2"
        >
          <a href="#" className="group flex flex-col">
            <span className="text-xl md:text-2xl font-serif font-bold tracking-[0.15em] text-brand-cream uppercase leading-none">
              ZEY'S
            </span>
            <span className="text-[10px] tracking-[0.4em] text-brand-caramel uppercase font-medium mt-1 transition-all group-hover:tracking-[0.5em]">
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
              className="group relative text-[11px] uppercase tracking-[0.3em] font-medium text-brand-cream/60 hover:text-brand-cream transition-colors"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-caramel transition-all duration-500 group-hover:w-full" />
            </motion.a>
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: LUXURY_EASE }}
          >
            <a
              href={WHATSAPP_LINK}
              className="flex items-center gap-3 px-6 py-2.5 bg-brand-caramel/10 border border-brand-caramel/20 text-brand-caramel text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-brand-caramel hover:text-luxury-black transition-all duration-500"
            >
              <ShoppingBag size={14} />
              <span>Commander</span>
            </a>
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-cream p-2 transition-transform active:scale-90"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="fixed inset-0 z-40 md:hidden bg-luxury-black/95 backdrop-blur-3xl flex flex-col justify-center items-center p-12"
          >
            <div className="flex flex-col gap-12 text-center">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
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
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-8 px-10 py-5 bg-brand-caramel text-luxury-black text-sm uppercase tracking-[0.3em] font-bold shadow-2xl shadow-brand-caramel/20"
              >
                Commander maintenant
              </motion.a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-8 right-8 text-brand-cream p-2"
            >
              <X size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
