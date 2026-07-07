import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK, NAV_LINKS } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Decorative background logo */}
      <div className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/4 pointer-events-none opacity-[0.03]">
        <span className="text-[25vw] font-serif italic font-bold">Zey's</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Identity */}
          <div className="lg:col-span-1 space-y-8">
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold tracking-tighter text-brand-cream leading-none">
                ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
              </span>
              <span className="text-[8px] uppercase tracking-[0.4em] text-brand-cream/40 mt-1">Maison de Douceurs</span>
            </div>
            <p className="text-brand-cream/40 text-sm font-light leading-relaxed max-w-xs">
              L'art de la pâtisserie artisanale marocaine réinventé pour les palais les plus exigeants de Rabat et Témara.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Instagram size={18} />, href: "#" },
                { icon: <MessageCircle size={18} />, href: WHATSAPP_LINK },
                { icon: <Mail size={18} />, href: "mailto:contact@zeyssweetness.com" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-cream/60 hover:text-brand-caramel hover:border-brand-caramel transition-all duration-300"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-8">
            <h4 className="text-brand-cream font-serif italic text-lg">Exploration</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-brand-cream/40 text-xs uppercase tracking-widest hover:text-brand-caramel transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Conciergerie */}
          <div className="space-y-8">
            <h4 className="text-brand-cream font-serif italic text-lg">Conciergerie</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-brand-cream/40 group">
                <MapPin size={18} className="text-brand-caramel shrink-0 group-hover:scale-110 transition-transform" />
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-widest font-bold text-brand-cream/60">Localisation</span>
                  <span className="text-xs font-light">Rabat & Témara, Maroc</span>
                </div>
              </li>
              <li className="flex items-start gap-4 text-brand-cream/40 group">
                <Phone size={18} className="text-brand-caramel shrink-0 group-hover:scale-110 transition-transform" />
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-widest font-bold text-brand-cream/60">Ligne Directe</span>
                  <span className="text-xs font-light">+212 6 00 00 00 00</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Availability */}
          <div className="space-y-8">
            <h4 className="text-brand-cream font-serif italic text-lg">Disponibilité</h4>
            <div className="space-y-4">
              <p className="text-brand-cream/40 text-xs font-light leading-relaxed">
                Nos créations sont confectionnées sur mesure. Veuillez prévoir un délai de 48h pour toute commande signature.
              </p>
              <motion.a
                href={WHATSAPP_LINK}
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-2 text-brand-caramel font-bold text-[10px] uppercase tracking-[0.2em] border-b border-brand-caramel/30 pb-2 hover:border-brand-caramel transition-all"
              >
                Discuter avec nous
                <MessageCircle size={14} />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="text-brand-cream/20 text-[8px] uppercase tracking-[0.4em]">
            © 2024 Zey's Sweetness. Artisans de Douceurs.
          </span>
          <div className="flex gap-10">
            <a href="#" className="text-brand-cream/20 text-[8px] uppercase tracking-[0.4em] hover:text-brand-caramel transition-colors">Politique de Confidentialité</a>
            <a href="#" className="text-brand-cream/20 text-[8px] uppercase tracking-[0.4em] hover:text-brand-caramel transition-colors">Mentions Légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
