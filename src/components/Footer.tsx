import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, MapPin, Phone, Mail, Clock, ShieldCheck, CreditCard, Sparkles, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-dark pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-brand-caramel/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 lg:gap-8 mb-32">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-10">
            <a href="#" className="flex flex-col">
              <span className="text-3xl font-serif font-bold tracking-[-0.05em] text-brand-cream leading-none">
                ZEY'S
              </span>
              <span className="text-xs tracking-[0.4em] text-brand-caramel font-medium uppercase mt-1 leading-none">
                Sweetness
              </span>
            </a>
            <p className="text-brand-cream/40 font-light leading-relaxed text-sm">
              Maison de douceurs artisanale spécialisée dans la haute pâtisserie marocaine.
              Une signature d'excellence à Rabat & Témara.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: "#" },
                { icon: Phone, href: WHATSAPP_LINK },
                { icon: Mail, href: "mailto:contact@zeyssweetness.com" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -3, backgroundColor: "rgba(198, 142, 94, 0.1)" }}
                  className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-brand-cream transition-all duration-300"
                >
                  <social.icon size={18} strokeWidth={1.5} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Conciergerie Column */}
          <div className="space-y-10 lg:pl-12">
            <h4 className="text-brand-cream uppercase tracking-[0.3em] text-[10px] font-bold flex items-center gap-2">
              <Sparkles size={12} className="text-brand-caramel" />
              Conciergerie
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-brand-cream/60 group">
                <MapPin size={18} className="text-brand-caramel/60 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-widest text-brand-cream font-medium">Boutique & Atelier</span>
                  <span className="text-sm font-light">Rabat & Témara, Maroc</span>
                </div>
              </li>
              <li className="flex items-start gap-4 text-brand-cream/60 group">
                <Phone size={18} className="text-brand-caramel/60 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-widest text-brand-cream font-medium">Service Client</span>
                  <span className="text-sm font-light">+212 6 00 00 00 00</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Disponibilité Column */}
          <div className="space-y-10 lg:pl-12">
            <h4 className="text-brand-cream uppercase tracking-[0.3em] text-[10px] font-bold flex items-center gap-2">
              <Clock size={12} className="text-brand-caramel" />
              Disponibilité
            </h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4 text-brand-cream/60">
                <ShieldCheck size={18} className="text-brand-caramel/60 shrink-0 mt-0.5" />
                <p className="text-sm font-light leading-relaxed">
                  Commandes sur mesure <span className="text-brand-caramel font-medium">48h à l'avance</span> pour garantir une fraîcheur absolue.
                </p>
              </div>
              <div className="flex items-start gap-4 text-brand-cream/60">
                <CreditCard size={18} className="text-brand-caramel/60 shrink-0 mt-0.5" />
                <p className="text-sm font-light leading-relaxed">
                  Livraison à domicile sécurisée sur <span className="text-brand-cream font-medium">Rabat, Salé et Témara</span>.
                </p>
              </div>
            </div>
          </div>

          {/* Newsletter / Action Column */}
          <div className="lg:pl-12 space-y-10">
            <h4 className="text-brand-cream uppercase tracking-[0.3em] text-[10px] font-bold">L'Expérience Zey's</h4>
            <div className="space-y-6">
              <p className="text-sm text-brand-cream/40 font-light leading-relaxed">
                Rejoignez-nous sur WhatsApp pour découvrir nos collections saisonnières et éditions limitées.
              </p>
              <a
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-3 text-brand-caramel border-b border-brand-caramel/30 pb-2 hover:border-brand-caramel transition-all duration-500 text-xs uppercase tracking-[0.2em] font-bold"
              >
                Démarrer une conversation
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <MessageCircle size={14} />
                </motion.div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/20 text-[9px] uppercase tracking-[0.3em] font-bold">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12">
            <span>© 2024 Zey's Sweetness. Artisanal Excellence.</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-brand-cream transition-colors duration-300">Confidentialité</a>
              <a href="#" className="hover:text-brand-cream transition-colors duration-300">Conditions</a>
            </div>
          </div>
          <span className="text-brand-caramel/40 italic font-serif lowercase tracking-normal text-sm">fait avec passion au maroc</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
