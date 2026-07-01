import React from 'react';
import { MapPin, MessageCircle, Mail, Instagram, ArrowUp } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-luxury-black pt-32 pb-16 px-6 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <span className="text-4xl font-serif tracking-tighter text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic">SWEETNESS</span>
              </span>
              <p className="text-brand-cream/50 font-light leading-relaxed max-w-sm text-lg">
                Maison de douceurs artisanale redéfinissant l'élégance de la pâtisserie marocaine à Rabat.
              </p>
            </div>

            <div className="flex gap-6">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: MessageCircle, href: WHATSAPP_LINK, label: 'WhatsApp' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel hover:text-luxury-black transition-all duration-500 group"
                  aria-label={social.label}
                >
                  <social.icon size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Conciergerie */}
          <div className="lg:col-span-3 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.4em] text-[10px] font-bold">Conciergerie</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-5 text-brand-cream/60 group">
                <MapPin size={18} className="text-brand-caramel/50 shrink-0 mt-1" />
                <span className="text-sm tracking-wide">Rabat & Témara, Maroc</span>
              </li>
              <li className="flex items-center gap-5 text-brand-cream/60 group">
                <MessageCircle size={18} className="text-brand-caramel/50 shrink-0" />
                <span className="text-sm tracking-wide">+212 6 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-5 text-brand-cream/60 group">
                <Mail size={18} className="text-brand-caramel/50 shrink-0" />
                <span className="text-sm tracking-wide">contact@zeyssweetness.com</span>
              </li>
            </ul>
          </div>

          {/* Disponibilité */}
          <div className="lg:col-span-4 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.4em] text-[10px] font-bold">Disponibilité</h4>
            <div className="space-y-6">
              <p className="text-brand-cream/60 leading-relaxed text-sm tracking-wide">
                Nos créations sont limitées. <br />
                Veuillez réserver votre coffret 48h à l'avance pour une expérience optimale.
              </p>
              <a
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-3 text-brand-cream text-[10px] uppercase tracking-[0.3em] font-bold group border-b border-brand-caramel/30 pb-2 hover:border-brand-caramel transition-all duration-500"
              >
                Commander maintenant
                <ArrowUp size={14} className="rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-8 text-brand-cream/30 text-[9px] uppercase tracking-[0.4em] font-medium">
            <span>© 2024 Zey's Sweetness. Collection Privée.</span>
            <div className="flex gap-12">
              <a href="#" className="hover:text-brand-caramel transition-colors">Politique de Confidentialité</a>
              <a href="#" className="hover:text-brand-caramel transition-colors">Conditions Générales</a>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-4 text-[9px] uppercase tracking-[0.5em] text-brand-caramel font-bold"
          >
            <span>Retour en haut</span>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-caramel group-hover:border-brand-caramel transition-all duration-500">
              <ArrowUp size={16} className="text-brand-cream group-hover:text-luxury-black transition-colors" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
