import React from 'react';
import { MapPin, Phone, Mail, Instagram, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-dark pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[radial-gradient(circle_at_50%_100%,rgba(198,142,94,0.05),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-20 mb-24">
          <div className="lg:col-span-2 space-y-10">
            <div className="flex flex-col">
              <span className="text-4xl font-serif font-bold tracking-tighter text-brand-cream leading-none">
                ZEY'S
              </span>
              <span className="text-sm tracking-[0.5em] uppercase text-brand-caramel font-bold">
                Sweetness
              </span>
            </div>
            <p className="text-brand-cream/50 font-light leading-relaxed max-w-sm text-lg">
              Une invitation au voyage gustatif à travers l'artisanat marocain d'excellence.
              Chaque création est une promesse d'élégance et de saveurs raffinées.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel hover:text-luxury-black transition-all duration-500">
                <Instagram size={20} />
              </a>
              <a href={WHATSAPP_LINK} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel hover:text-luxury-black transition-all duration-500">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-cream uppercase tracking-[0.3em] text-[10px] font-bold border-b border-white/10 pb-4">Conciergerie</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-brand-cream/60 group">
                <MapPin size={18} className="text-brand-caramel shrink-0 mt-1" />
                <span className="font-light">Rabat & Témara, Maroc</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group">
                <Phone size={18} className="text-brand-caramel shrink-0" />
                <span className="font-light">+212 6 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group">
                <Mail size={18} className="text-brand-caramel shrink-0" />
                <span className="font-light">contact@zeyssweetness.com</span>
              </li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-cream uppercase tracking-[0.3em] text-[10px] font-bold border-b border-white/10 pb-4">Disponibilité</h4>
            <div className="space-y-6">
              <p className="text-brand-cream/60 font-light leading-relaxed">
                Sur mesure 48h à l'avance.
                Livraison privée sur Rabat et Témara.
              </p>
              <a
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-3 text-brand-caramel group font-medium tracking-wide"
              >
                <span className="border-b border-brand-caramel/30 pb-1 group-hover:border-brand-caramel transition-colors">Conversation WhatsApp</span>
                <MessageCircle size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/20 text-[9px] uppercase tracking-[0.4em] font-bold">
          <span>© 2024 Zey's Sweetness. Maison de Douceurs.</span>
          <div className="flex gap-12">
            <a href="#" className="hover:text-brand-caramel transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-brand-caramel transition-colors">Mentions Légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
