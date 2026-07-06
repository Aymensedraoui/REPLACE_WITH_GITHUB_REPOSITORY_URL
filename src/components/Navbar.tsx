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
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6',
        isScrolled ? 'py-4 bg-luxury-black/80 backdrop-blur-2xl border-b border-white/5' : 'py-8 bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.a
          href="/"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col group"
        >
          <span className="text-xl md:text-2xl font-serif font-bold tracking-tighter text-brand-cream group-hover:text-brand-caramel transition-colors duration-500">
            ZEY'S <span className="text-brand-caramel italic font-normal group-hover:text-brand-cream transition-colors duration-500">Sweetness</span>
          </span>
          <span className="text-[8px] uppercase tracking-[0.4em] text-brand-cream/40 -mt-1">Maison de douceurs</span>
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {NAV_LINKS.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, ease: LUXURY_EASE }}
              className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/60 hover:text-brand-caramel transition-colors font-medium relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-brand-caramel transition-all duration-500 group-hover:w-full" />
            </motion.a>
          ))}
          <motion.a
            href={WHATSAPP_LINK}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-brand-caramel text-luxury-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-rose transition-all duration-500 shadow-xl shadow-brand-caramel/20 flex items-center gap-2"
          >
            <MessageCircle size={14} />
            <span>Commander</span>
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-cream p-2"
            aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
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
            className="fixed inset-0 z-50 md:hidden bg-luxury-black flex flex-col p-12"
          >
            <div className="flex justify-between items-center mb-20">
              <span className="text-xl font-serif font-bold tracking-tighter text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-cream"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col gap-10">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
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
                transition={{ delay: 0.4 }}
                className="mt-10 w-full py-5 bg-brand-caramel text-luxury-black text-center font-bold uppercase tracking-[0.2em] text-xs"
              >
                Commander via WhatsApp
              </motion.a>
            </div>

            <div className="mt-auto pt-20 border-t border-white/5">
              <p className="text-brand-cream/40 text-[10px] uppercase tracking-[0.3em] mb-4">Suivez-nous</p>
              <div className="flex gap-8">
                <a href="#" className="text-brand-cream/60 hover:text-brand-caramel transition-colors">Instagram</a>
                <a href="#" className="text-brand-cream/60 hover:text-brand-caramel transition-colors">Facebook</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
