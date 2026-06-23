import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '../lib/utils';
import { NAV_LINKS, WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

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
        'fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 md:px-12 py-6',
        isScrolled ? 'bg-luxury-black/90 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent'
      )}
    >
      <div className="max-w-[1800px] mx-auto flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: LUXURY_EASE }}
          className="flex items-center gap-2"
        >
          <a href="/" className="group">
            <span className="text-xl md:text-2xl font-serif font-bold tracking-tighter text-brand-cream group-hover:text-brand-caramel transition-colors duration-500">
              ZEY'S <span className="text-brand-caramel italic group-hover:text-brand-cream">Sweetness</span>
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
              transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: LUXURY_EASE }}
              className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/60 hover:text-brand-caramel transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-caramel transition-all duration-500 group-hover:w-full" />
            </motion.a>
          ))}
          <motion.a
            href={WHATSAPP_LINK}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: LUXURY_EASE }}
            className="flex items-center gap-2 px-6 py-2 border border-brand-caramel/30 text-brand-caramel text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-brand-caramel hover:text-luxury-black transition-all duration-500"
          >
            <Phone size={12} />
            Commander
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-cream p-2"
            aria-label="Toggle Menu"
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
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="fixed inset-0 z-40 md:hidden bg-luxury-black flex flex-col justify-center items-center p-12"
          >
             <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-8 right-8 text-brand-cream p-2"
            >
              <X size={32} />
            </button>
            <div className="flex flex-col gap-8 text-center">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-serif text-brand-cream hover:text-brand-caramel"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href={WHATSAPP_LINK}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-8 px-8 py-4 bg-brand-caramel text-luxury-black font-bold uppercase tracking-[0.2em] text-sm"
              >
                Commander via WhatsApp
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
