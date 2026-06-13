import React from 'react';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-dark pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          <div className="space-y-8">
            <span className="text-3xl font-serif font-bold tracking-tighter text-brand-cream">
              ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
            </span>
            <p className="text-brand-cream/50 font-light leading-relaxed max-w-xs">
              Maison de douceurs artisanale spécialisée dans les cookies signatures et dattes farcies premium.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel transition-all">
                <Instagram size={18} />
              </a>
              <a href="https://wa.me/212600000000" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel transition-all">
                <Phone size={18} />
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-brand-cream uppercase tracking-widest text-xs font-bold">Contact & Localisation</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 text-brand-cream/60 group">
                <MapPin size={20} className="text-brand-caramel shrink-0" />
                <span>Rabat & Témara, Maroc</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group">
                <Phone size={20} className="text-brand-caramel shrink-0" />
                <span>+212 6 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group">
                <Mail size={20} className="text-brand-caramel shrink-0" />
                <span>contact@zeyssweetness.com</span>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-brand-cream uppercase tracking-widest text-xs font-bold">Horaires & Commandes</h4>
            <p className="text-brand-cream/60 leading-relaxed">
              Commandes sur mesure 48h à l'avance. Livraison à domicile sur Rabat et Témara.
            </p>
            <a
              href="https://wa.me/212600000000"
              className="inline-block border-b border-brand-caramel text-brand-caramel pb-1 hover:text-brand-rose hover:border-brand-rose transition-colors"
            >
              Démarrer une conversation WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-brand-cream/30 text-[10px] uppercase tracking-[0.2em]">
          <span>© 2024 Zey's Sweetness. All rights reserved.</span>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-cream transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
