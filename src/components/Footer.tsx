import React from 'react';
import { MapPin, Mail, Instagram, MessageCircle, Clock } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-32 pb-16 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Background Decorative Accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-brand-caramel/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-2 space-y-10">
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold tracking-tight text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic font-normal">Sweetness</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.5em] text-brand-caramel/60 mt-2">
                Maison de douceurs d'exception
              </span>
            </div>

            <p className="text-brand-cream/50 font-light leading-relaxed max-w-sm text-lg">
              Une manufacture artisanale dédiée à l'excellence sucrée,
              sublimant les classiques pour les palais les plus exigeants de Rabat et Témara.
            </p>

            <div className="flex gap-6">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: MessageCircle, href: WHATSAPP_LINK, label: "WhatsApp" },
                { icon: Mail, href: "mailto:contact@zeyssweetness.com", label: "Email" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel hover:text-luxury-black transition-all duration-500 group"
                >
                  <social.icon size={20} className="transition-transform group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Disponibilité</h4>
            <ul className="space-y-8">
              <li className="flex items-start gap-4 text-brand-cream/60 group">
                <MapPin size={20} className="text-brand-caramel shrink-0" />
                <div className="flex flex-col gap-1">
                  <span className="text-brand-cream font-medium">Ateliers de Création</span>
                  <span className="text-sm">Rabat & Témara, Maroc</span>
                </div>
              </li>
              <li className="flex items-start gap-4 text-brand-cream/60 group">
                <Clock size={20} className="text-brand-caramel shrink-0" />
                <div className="flex flex-col gap-1">
                  <span className="text-brand-cream font-medium">Sur Commande</span>
                  <span className="text-sm italic">Délai minimum : 48h</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Conciergerie</h4>
            <div className="space-y-6">
              <p className="text-brand-cream/60 text-sm leading-relaxed italic">
                "Chaque commande est une collaboration unique. Parlons de votre projet."
              </p>
              <a
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-3 text-brand-cream border-b border-brand-caramel/30 pb-2 hover:text-brand-caramel hover:border-brand-caramel transition-all duration-500 group"
              >
                <span className="text-xs uppercase tracking-[0.2em] font-bold">Lancer une conversation</span>
                <MessageCircle size={16} className="text-brand-caramel transition-transform group-hover:translate-x-1" />
              </a>
              <div className="flex flex-col gap-2 pt-4">
                <span className="text-[10px] uppercase tracking-widest text-brand-cream/30">Ligne Directe</span>
                <span className="text-brand-cream font-serif">+212 6 00 00 00 00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="text-brand-cream/20 text-[9px] uppercase tracking-[0.4em]">
            © 2024 Zey's Sweetness — Artisanat de Luxe. Rabat.
          </span>
          <div className="flex gap-10">
            {['Privacy', 'TOS', 'Delivery'].map((item) => (
              <a key={item} href="#" className="text-brand-cream/20 text-[9px] uppercase tracking-[0.4em] hover:text-brand-caramel transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
