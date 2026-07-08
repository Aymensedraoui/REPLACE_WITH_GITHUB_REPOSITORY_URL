import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK, NAV_LINKS, LUXURY_EASE } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] bg-brand-caramel/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-32">
          <div className="lg:col-span-2 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: LUXURY_EASE }}
            >
              <span className="text-2xl md:text-3xl font-serif font-bold tracking-tighter text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
              </span>
              <p className="mt-6 text-brand-cream/40 font-light leading-relaxed max-w-sm text-lg">
                Maison de douceurs artisanale spécialisée dans l'exceptionnel.
                Une quête permanente de perfection gustative et esthétique.
              </p>
            </motion.div>

            <div className="flex gap-6">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: MessageCircle, href: WHATSAPP_LINK, label: "WhatsApp" },
                { icon: Mail, href: "mailto:contact@zeyssweetness.com", label: "Email" }
              ].map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -5, backgroundColor: 'rgba(198, 142, 94, 0.1)' }}
                  transition={{ delay: i * 0.1 }}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Navigation</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-brand-cream/60 hover:text-brand-caramel transition-colors font-light">
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a href={WHATSAPP_LINK} className="text-brand-cream/60 hover:text-brand-caramel transition-colors font-light">
                  Commander
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Disponibilité</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-brand-cream/60">
                <MapPin size={18} className="text-brand-caramel shrink-0 mt-1" />
                <div className="space-y-1">
                  <span className="block text-brand-cream font-medium">Rabat & Témara</span>
                  <span className="text-xs font-light">Livraison à domicile & Points de retrait</span>
                </div>
              </li>
              <li className="flex items-start gap-4 text-brand-cream/60">
                <Phone size={18} className="text-brand-caramel shrink-0 mt-1" />
                <div className="space-y-1">
                  <span className="block text-brand-cream font-medium">+212 6 00 00 00 00</span>
                  <span className="text-xs font-light">Conciergerie WhatsApp 7j/7</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-brand-cream/20 text-[9px] uppercase tracking-[0.3em] font-medium">
            © 2024 Zey's Sweetness. Éclats de Douceur à Rabat.
          </div>
          <div className="flex gap-10 text-brand-cream/20 text-[9px] uppercase tracking-[0.3em] font-medium">
            <a href="#" className="hover:text-brand-caramel transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-brand-caramel transition-colors">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
