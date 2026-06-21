import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_LINK, BRAND_COLORS } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-32 pb-16 px-6 relative border-t border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-brand-caramel/40 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-20 mb-32">
          <div className="lg:col-span-2 space-y-12">
            <a href="/" className="text-3xl font-serif font-bold tracking-tighter text-brand-cream inline-block">
              ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
            </a>
            <p className="text-brand-cream/40 font-light leading-relaxed max-w-sm text-lg">
              Une maison de haute pâtisserie dédiée à l'excellence et au raffinement.
              Chaque détail est pensé pour créer une émotion gustative unique.
            </p>
            <div className="flex gap-6">
              {[
                { icon: Instagram, href: '#' },
                { icon: Phone, href: WHATSAPP_LINK },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -4, backgroundColor: BRAND_COLORS.caramel, borderColor: BRAND_COLORS.caramel }}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream transition-all duration-500"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Contact</h4>
            <ul className="space-y-6">
              <li className="group">
                <a href="#" className="flex items-start gap-4 text-brand-cream/50 hover:text-brand-cream transition-colors duration-500">
                  <MapPin size={18} className="text-brand-caramel/60 group-hover:text-brand-caramel transition-colors" />
                  <span className="text-sm font-light">Rabat & Témara, Maroc</span>
                </a>
              </li>
              <li className="group">
                <a href={`tel:+212600000000`} className="flex items-center gap-4 text-brand-cream/50 hover:text-brand-cream transition-colors duration-500">
                  <Phone size={18} className="text-brand-caramel/60 group-hover:text-brand-caramel transition-colors" />
                  <span className="text-sm font-light">+212 6 00 00 00 00</span>
                </a>
              </li>
              <li className="group">
                <a href="mailto:contact@zeyssweetness.com" className="flex items-center gap-4 text-brand-cream/50 hover:text-brand-cream transition-colors duration-500">
                  <Mail size={18} className="text-brand-caramel/60 group-hover:text-brand-caramel transition-colors" />
                  <span className="text-sm font-light">contact@zeyssweetness.com</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Commandes</h4>
            <div className="space-y-6">
              <p className="text-brand-cream/40 text-sm font-light leading-relaxed">
                Nos créations sont confectionnées sur demande. Prévoir un délai de 48h.
              </p>
              <motion.a
                href={WHATSAPP_LINK}
                className="group flex items-center gap-2 text-brand-caramel text-xs uppercase tracking-[0.2em] font-bold"
              >
                <span>Conversation WhatsApp</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="text-brand-cream/20 text-[9px] uppercase tracking-[0.3em] font-medium">
            © 2024 Zey's Sweetness. All rights reserved.
          </span>
          <div className="flex gap-10">
            <a href="#" className="text-brand-cream/20 hover:text-brand-caramel text-[9px] uppercase tracking-[0.3em] font-medium transition-colors">Privacy</a>
            <a href="#" className="text-brand-cream/20 hover:text-brand-caramel text-[9px] uppercase tracking-[0.3em] font-medium transition-colors">Terms</a>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-brand-cream/20 text-[9px] uppercase tracking-[0.3em] font-medium">Crafted with</span>
            <div className="w-1 h-1 bg-brand-caramel rounded-full animate-subtle-pulse" />
            <span className="text-brand-cream/20 text-[9px] uppercase tracking-[0.3em] font-medium uppercase">Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
