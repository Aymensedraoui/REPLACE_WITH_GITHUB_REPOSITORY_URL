import React from 'react';
import { MapPin, Phone, Mail, Instagram, ArrowUp } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-luxury-black pt-40 pb-20 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-brand-caramel/50 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 mb-32">
          <div className="md:col-span-5 space-y-12">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-brand-caramel flex items-center justify-center text-luxury-black font-serif text-2xl font-bold">
                Z
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-2xl font-serif font-bold tracking-tight text-brand-cream">
                  ZEY'S
                </span>
                <span className="text-[12px] tracking-ultra-wide text-brand-caramel uppercase font-medium">
                  Sweetness
                </span>
              </div>
            </div>

            <p className="text-brand-cream/50 font-light leading-relaxed text-lg max-w-sm italic">
              "L'excellence n'est pas un acte, c'est une habitude. Nous façonnons chaque douceur comme une pièce d'orfèvrerie."
            </p>

            <div className="flex gap-6">
              {[
                { icon: Instagram, href: "#" },
                { icon: Phone, href: WHATSAPP_LINK },
                { icon: Mail, href: "mailto:contact@zeyssweetness.com" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel hover:text-luxury-black transition-all duration-500 group"
                >
                  <social.icon size={20} strokeWidth={1.5} className="transition-transform group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-ultra-wide text-[10px] font-bold">Conciergerie</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-brand-cream/60 group cursor-pointer">
                <MapPin size={18} className="text-brand-caramel/50 shrink-0 group-hover:text-brand-caramel transition-colors" />
                <span className="text-sm tracking-wide">Rabat & Témara, Maroc</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group cursor-pointer">
                <Phone size={18} className="text-brand-caramel/50 shrink-0 group-hover:text-brand-caramel transition-colors" />
                <span className="text-sm tracking-wide">+212 6 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group cursor-pointer">
                <Mail size={18} className="text-brand-caramel/50 shrink-0 group-hover:text-brand-caramel transition-colors" />
                <span className="text-sm tracking-wide">contact@zeyssweetness.com</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-ultra-wide text-[10px] font-bold">Disponibilité</h4>
            <div className="space-y-6">
              <p className="text-brand-cream/60 leading-relaxed text-sm tracking-wide font-light">
                Chaque commande est une création unique. Nous vous recommandons de réserver au minimum <span className="text-brand-caramel font-medium">48h à l'avance</span> pour garantir l'excellence.
              </p>
              <a
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-4 text-brand-caramel group"
              >
                <span className="text-[10px] uppercase tracking-ultra-wide font-bold">Vérifier la disponibilité</span>
                <div className="w-8 h-px bg-brand-caramel/30 group-hover:w-12 transition-all" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/30 text-[10px] uppercase tracking-ultra-wide font-medium">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <span>© 2024 Zey's Sweetness. All rights reserved.</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-brand-caramel transition-colors">Politique de Confidentialité</a>
              <a href="#" className="hover:text-brand-caramel transition-colors">Conditions Générales</a>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-4 group text-brand-cream/60 hover:text-brand-caramel transition-colors"
          >
            <span>Retour en haut</span>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all group-hover:border-brand-caramel">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
