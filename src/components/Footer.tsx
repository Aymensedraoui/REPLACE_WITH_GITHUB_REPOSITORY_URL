import React from 'react';
import { Instagram, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-40 pb-16 px-6 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32 mb-32">
          <div className="lg:col-span-5 space-y-12">
            <a href="#" className="inline-block">
              <span className="text-3xl font-serif font-bold tracking-tighter text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
              </span>
            </a>
            <p className="text-brand-cream/40 font-light leading-relaxed max-w-sm text-lg">
              L'excellence de la pâtisserie artisanale marocaine. Spécialiste des créations signatures pour moments d'exception.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-14 h-14 rounded-full border border-white/5 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel hover:text-luxury-black transition-all duration-500">
                <Instagram size={22} />
              </a>
              <a href={WHATSAPP_LINK} className="w-14 h-14 rounded-full border border-white/5 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel hover:text-luxury-black transition-all duration-500">
                <MessageCircle size={22} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            <div className="space-y-10">
              <h4 className="text-brand-caramel uppercase tracking-[0.4em] text-[10px] font-bold">Maison de Douceurs</h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 text-brand-cream/60 group">
                  <MapPin size={20} className="text-brand-caramel/50 shrink-0 mt-1" />
                  <span className="font-light">Rabat & Témara, Maroc</span>
                </li>
                <li className="flex items-center gap-4 text-brand-cream/60 group">
                  <Phone size={20} className="text-brand-caramel/50 shrink-0" />
                  <span className="font-light">+212 6 00 00 00 00</span>
                </li>
                <li className="flex items-center gap-4 text-brand-cream/60 group">
                  <Mail size={20} className="text-brand-caramel/50 shrink-0" />
                  <span className="font-light">contact@zeyssweetness.com</span>
                </li>
              </ul>
            </div>

            <div className="space-y-10">
              <h4 className="text-brand-caramel uppercase tracking-[0.4em] text-[10px] font-bold">Commandes</h4>
              <p className="text-brand-cream/50 leading-relaxed font-light">
                Chaque pièce est faite à la demande. Merci de prévoir un délai de 48h. Livraison sur Rabat et Témara.
              </p>
              <a
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-3 text-brand-caramel text-[10px] uppercase tracking-[0.3em] font-bold border-b border-brand-caramel/30 pb-2 hover:border-brand-caramel transition-colors"
              >
                Démarrer une conversation
              </a>
            </div>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/20 text-[9px] uppercase tracking-[0.4em] font-bold">
          <span>© 2024 Zey's Sweetness. Artisans de Douceurs.</span>
          <div className="flex gap-12">
            <a href="#" className="hover:text-brand-cream transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-brand-cream transition-colors">Conditions</a>
          </div>
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute bottom-0 right-0 pointer-events-none opacity-[0.02] translate-y-1/4 translate-x-1/4">
        <span className="font-serif text-[300px] leading-none select-none">ZEYS</span>
      </div>
    </footer>
  );
};

export default Footer;
