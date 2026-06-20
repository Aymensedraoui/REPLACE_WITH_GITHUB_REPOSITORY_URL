import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Smartphone } from 'lucide-react';
import { cn } from '../lib/utils';
import { LUXURY_EASE } from '../lib/constants';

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

  const navLinks = [
    { name: 'Collections', href: '#products' },
    { name: 'Notre Histoire', href: '#story' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 py-6 md:px-12',
        isScrolled ? 'bg-luxury-black/90 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent'
      )}
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: LUXURY_EASE }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="relative">
            <span className="text-2xl md:text-3xl font-serif font-bold tracking-tighter text-brand-cream">
              ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
            </span>
            <div className="absolute -bottom-1 left-0 w-0 h-px bg-brand-caramel transition-all duration-700 group-hover:w-full" />
          </div>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-10">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.8, ease: LUXURY_EASE }}
                className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/60 hover:text-brand-caramel transition-colors duration-500 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-caramel/50 transition-all duration-500 group-hover:w-full" />
              </motion.a>
            ))}
          </div>

          <motion.a
            href="https://wa.me/212600000000"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: LUXURY_EASE }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 px-8 py-3 bg-brand-caramel text-luxury-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-rose transition-all duration-500 shadow-lg shadow-brand-caramel/10"
          >
            <Smartphone size={14} strokeWidth={2.5} />
            Commander
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-6">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-cream p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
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
            className="fixed inset-0 top-[72px] bg-luxury-black/98 backdrop-blur-2xl z-40 md:hidden flex flex-col items-center justify-center"
          >
            <div className="flex flex-col gap-12 text-center p-12">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-serif text-brand-cream hover:text-brand-caramel transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="https://wa.me/212600000000"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-8 px-12 py-5 bg-brand-caramel text-luxury-black font-bold uppercase tracking-widest flex items-center gap-4"
              >
                <Smartphone size={20} />
                WhatsApp
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
