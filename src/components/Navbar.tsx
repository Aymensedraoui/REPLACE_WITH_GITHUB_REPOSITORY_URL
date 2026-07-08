import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { NAV_LINKS, WHATSAPP_LINK } from '../lib/constants';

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
        'fixed top-0 left-0 w-full z-[100] transition-all duration-700 px-6 py-6',
        isScrolled ? 'bg-luxury-black/80 backdrop-blur-2xl border-b border-white/5 py-4' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative z-[101]"
        >
          <a href="#" className="flex flex-col">
            <span className="text-xl md:text-2xl font-serif font-bold tracking-tighter text-brand-cream">
              ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
            </span>
            <span className="text-[8px] uppercase tracking-[0.4em] text-brand-caramel/60 -mt-1 font-medium">Maison de douceurs</span>
          </a>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-10">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/60 hover:text-brand-caramel transition-colors relative group"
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
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3 bg-brand-caramel text-luxury-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-rose transition-all flex items-center gap-2"
          >
            <MessageCircle size={14} />
            <span>Commander</span>
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4 relative z-[101]">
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
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-luxury-black/95 backdrop-blur-2xl z-[100] flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-10 p-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-serif text-brand-cream hover:text-brand-caramel transition-colors italic"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                href={WHATSAPP_LINK}
                className="mt-8 px-12 py-5 bg-brand-caramel text-luxury-black text-center font-bold uppercase tracking-[0.2em] text-sm flex items-center gap-3"
              >
                <MessageCircle size={20} />
                Commander sur WhatsApp
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
