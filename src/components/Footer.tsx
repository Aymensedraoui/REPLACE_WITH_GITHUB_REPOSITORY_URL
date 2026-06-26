import React from 'react';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-48 pb-24 px-6 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] bg-brand-caramel/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-32">
          <div className="md:col-span-2 space-y-12">
            <a href="#" className="inline-block group">
              <span className="text-4xl font-serif font-bold tracking-tighter text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
              </span>
            </a>
            <p className="text-brand-cream/50 font-light leading-relaxed max-w-sm text-lg">
              Maison de douceurs artisanale spécialisée dans les cookies signatures et dattes farcies premium. L'excellence du goût à Rabat et Témara.
            </p>
            <div className="flex gap-6">
              {[
                { icon: <Instagram size={20} />, href: "#" },
                { icon: <Phone size={20} />, href: WHATSAPP_LINK },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel hover:text-luxury-black transition-all duration-500"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Conciergerie</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-brand-cream/60 group cursor-default">
                <MapPin size={18} className="text-brand-caramel shrink-0 mt-1" />
                <span className="group-hover:text-brand-cream transition-colors">Rabat & Témara, Maroc</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group cursor-default">
                <Phone size={18} className="text-brand-caramel shrink-0" />
                <span className="group-hover:text-brand-cream transition-colors">+212 6 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group cursor-default">
                <Mail size={18} className="text-brand-caramel shrink-0" />
                <span className="group-hover:text-brand-cream transition-colors">contact@zeyssweetness.com</span>
              </li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Disponibilité</h4>
            <div className="space-y-6 text-brand-cream/60">
              <p className="leading-relaxed group cursor-default hover:text-brand-cream transition-colors">
                Commandes sur mesure <span className="text-brand-caramel italic">48h à l'avance</span>.
              </p>
              <p className="leading-relaxed group cursor-default hover:text-brand-cream transition-colors">
                Livraison à domicile sur <br /> Rabat et Témara.
              </p>
              <a
                href={WHATSAPP_LINK}
                className="inline-block border-b border-brand-caramel/30 text-brand-caramel pb-1 hover:text-brand-rose hover:border-brand-rose hover:border-b-brand-rose transition-all duration-500 uppercase tracking-widest text-[10px] font-bold"
              >
                Démarrer une conversation
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/20 text-[9px] uppercase tracking-[0.4em] font-medium">
          <span>© 2024 Zey's Sweetness — Maison de Douceurs.</span>
          <div className="flex gap-12">
            <a href="#" className="hover:text-brand-caramel transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-brand-caramel transition-colors">Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
