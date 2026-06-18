import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Phone } from 'lucide-react';
import { cn } from '../lib/utils';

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

  const navLinks = [
    { name: 'Collections', href: '#products' },
    { name: 'Héritage', href: '#story' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-[100] transition-all duration-700 px-6 py-6',
        isScrolled ? 'py-4' : 'py-8'
      )}
    >
      <div className={cn(
        "max-w-7xl mx-auto flex items-center justify-between px-8 py-4 rounded-full transition-all duration-700 border",
        isScrolled
          ? "bg-luxury-black/60 backdrop-blur-2xl border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.8)]"
          : "bg-transparent border-transparent"
      )}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <a href="#" className="group flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-caramel rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-[0_0_15px_rgba(198,142,94,0.5)]">
              <span className="text-luxury-black font-serif font-bold text-xl">Z</span>
            </div>
            <span className="text-xl font-serif font-bold tracking-widest text-brand-cream hidden sm:block">
              ZEY'S <span className="text-brand-caramel italic font-normal">Sweetness</span>
            </span>
          </a>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/60 hover:text-brand-caramel transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-caramel transition-all duration-500 group-hover:w-full" />
            </motion.a>
          ))}
          <motion.a
            href="https://wa.me/212600000000"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-2.5 bg-brand-caramel text-luxury-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-rose transition-all duration-300 rounded-full shadow-[0_0_20px_rgba(198,142,94,0.3)]"
          >
            Commander
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-10 h-10 flex items-center justify-center text-brand-cream glass-card rounded-full border-white/10"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-6 right-6 mt-4 md:hidden"
          >
            <div className="glass-card rounded-[32px] border-white/10 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <div className="flex flex-col gap-8">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-serif text-brand-cream hover:text-brand-caramel flex items-center justify-between group"
                  >
                    <span>{link.name}</span>
                    <div className="w-8 h-px bg-brand-caramel/30 group-hover:w-12 transition-all duration-500" />
                  </motion.a>
                ))}

                <div className="pt-8 border-t border-white/5 flex flex-col gap-6">
                  <div className="flex gap-4">
                    <a href="#" className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-brand-cream border-white/10">
                      <Instagram size={20} />
                    </a>
                    <a href="tel:+212600000000" className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-brand-cream border-white/10">
                      <Phone size={20} />
                    </a>
                  </div>
                  <a
                    href="https://wa.me/212600000000"
                    className="w-full py-5 bg-brand-caramel text-luxury-black text-center font-bold uppercase tracking-[0.2em] text-xs rounded-2xl"
                  >
                    Commander sur WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
