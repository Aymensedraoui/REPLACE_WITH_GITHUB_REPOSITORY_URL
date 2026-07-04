import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, MessageCircle, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-caramel/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-12">
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold tracking-[0.2em] text-brand-cream uppercase leading-none">
                ZEY'S
              </span>
              <span className="text-xs tracking-[0.6em] text-brand-caramel uppercase font-medium mt-2">
                Sweetness
              </span>
            </div>

            <p className="text-brand-cream/40 font-light leading-relaxed max-w-sm text-lg italic">
              "L'excellence est notre signature. Chaque création est un voyage sensoriel unique au cœur de l'artisanat marocain."
            </p>

            <div className="flex gap-6">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: MessageCircle, href: WHATSAPP_LINK, label: 'WhatsApp' },
                { icon: Mail, href: 'mailto:contact@zeyssweetness.com', label: 'Email' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -5 }}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel hover:text-luxury-black transition-all duration-500"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Conciergerie Column */}
          <div className="lg:col-span-4 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.4em] text-[10px] font-bold">Conciergerie & Services</h4>
            <ul className="space-y-8">
              <li className="group cursor-default">
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="text-brand-caramel/50 mt-1 shrink-0" />
                  <div>
                    <span className="block text-brand-cream font-serif text-xl mb-1">Rabat & Témara</span>
                    <span className="text-brand-cream/30 text-xs uppercase tracking-widest">Livraison Privée & Retrait</span>
                  </div>
                </div>
              </li>
              <li className="group cursor-default">
                <div className="flex items-start gap-4">
                  <MessageCircle size={20} className="text-brand-caramel/50 mt-1 shrink-0" />
                  <div>
                    <span className="block text-brand-cream font-serif text-xl mb-1">+212 6 00 00 00 00</span>
                    <span className="text-brand-cream/30 text-xs uppercase tracking-widest">Service Client & Commandes</span>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* Availability Column */}
          <div className="lg:col-span-3 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.4em] text-[10px] font-bold">Disponibilité</h4>
            <div className="space-y-6">
              <p className="text-brand-cream/50 leading-relaxed font-light">
                Chaque pièce étant confectionnée à la main, nous vous recommandons de passer commande <span className="text-brand-caramel">48h à l'avance</span>.
              </p>
              <a
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-2 text-brand-cream group border-b border-brand-caramel/30 pb-2 hover:border-brand-caramel transition-all duration-500"
              >
                <span className="text-xs uppercase tracking-[0.3em] font-bold">Commander maintenant</span>
                <ArrowUpRight size={14} className="text-brand-caramel transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/20 text-[9px] uppercase tracking-[0.3em] font-medium">
          <div className="flex gap-12">
            <span>© 2024 Zey's Sweetness — Maison de Douceurs</span>
            <span className="hidden md:inline">Rabat, Maroc</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-caramel transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-brand-caramel transition-colors">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
