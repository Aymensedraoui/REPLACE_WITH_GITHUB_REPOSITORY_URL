import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Clock, ShieldCheck } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-caramel/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Column */}
          <div className="space-y-8 lg:col-span-1">
            <span className="text-3xl font-serif font-bold tracking-tighter text-brand-cream">
              ZEY'S <span className="text-brand-caramel italic font-normal">Sweetness</span>
            </span>
            <p className="text-brand-cream/40 font-light leading-relaxed text-sm max-w-xs">
              Une immersion dans la haute pâtisserie marocaine. Excellence, tradition et raffinement au cœur de chaque création.
            </p>
            <div className="flex gap-6">
              <motion.a
                whileHover={{ y: -3, color: '#C68E5E' }}
                href="#"
                className="text-brand-cream/60 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} strokeWidth={1.5} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, color: '#C68E5E' }}
                href={WHATSAPP_LINK}
                className="text-brand-cream/60 transition-colors"
                aria-label="WhatsApp"
              >
                <Phone size={20} strokeWidth={1.5} />
              </motion.a>
            </div>
          </div>

          {/* Conciergerie Column */}
          <div className="space-y-8">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">La Conciergerie</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-brand-cream/60 group">
                <MapPin size={18} className="text-brand-caramel shrink-0 mt-0.5" strokeWidth={1.5} />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-brand-cream">Rabat & Témara</p>
                  <p className="text-xs text-brand-cream/40">Livraison à domicile & Points de retrait</p>
                </div>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group">
                <Mail size={18} className="text-brand-caramel shrink-0" strokeWidth={1.5} />
                <span className="text-sm">contact@zeyssweetness.com</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group">
                <Phone size={18} className="text-brand-caramel shrink-0" strokeWidth={1.5} />
                <span className="text-sm">+212 6 00 00 00 00</span>
              </li>
            </ul>
          </div>

          {/* Availability Column */}
          <div className="space-y-8">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Disponibilité</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-brand-cream/60">
                <Clock size={18} className="text-brand-caramel shrink-0 mt-0.5" strokeWidth={1.5} />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-brand-cream">Sur Mesure</p>
                  <p className="text-xs text-brand-cream/40">Commande minimum 48h à l'avance</p>
                </div>
              </li>
              <li className="flex items-start gap-4 text-brand-cream/60">
                <ShieldCheck size={18} className="text-brand-caramel shrink-0 mt-0.5" strokeWidth={1.5} />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-brand-cream">Qualité Garantie</p>
                  <p className="text-xs text-brand-cream/40">Ingrédients 100% naturels & premium</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Orders Column */}
          <div className="space-y-8">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Réservations</h4>
            <p className="text-brand-cream/40 text-sm leading-relaxed">
              Pour vos événements ou cadeaux d'entreprise, bénéficiez d'un accompagnement personnalisé.
            </p>
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ x: 5 }}
              className="inline-block border-b border-brand-caramel/30 text-brand-caramel pb-2 text-[10px] uppercase tracking-[0.2em] font-bold hover:border-brand-caramel transition-all"
            >
              Démarrer une conversation
            </motion.a>
          </div>
        </div>

        {/* Legal & Credits */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/20 text-[9px] uppercase tracking-[0.3em]">
          <p>© 2024 Zey's Sweetness. Artisans de Douceurs.</p>
          <div className="flex gap-12">
            <motion.a whileHover={{ color: '#F5EFE6' }} href="#" className="transition-colors">Mentions Légales</motion.a>
            <motion.a whileHover={{ color: '#F5EFE6' }} href="#" className="transition-colors">Confidentialité</motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
