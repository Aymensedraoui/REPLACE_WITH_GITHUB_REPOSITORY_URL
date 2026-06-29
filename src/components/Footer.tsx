import React from 'react';
import { MapPin, Phone, Mail, Instagram, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-caramel/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-2 space-y-12">
            <a href="/" className="inline-block group">
              <span className="text-4xl font-serif font-bold tracking-tighter text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic group-hover:text-brand-rose transition-colors duration-500">Sweetness</span>
              </span>
            </a>
            <p className="text-brand-cream/40 font-light text-xl leading-relaxed max-w-md italic">
              "L'excellence est notre ingrédient secret. <br />
              Chaque douceur raconte une histoire de passion et de tradition."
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
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream/60 hover:bg-brand-caramel hover:text-luxury-black hover:border-brand-caramel transition-all duration-500 group"
                >
                  <social.icon size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Conciergerie</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-brand-cream/50 group">
                <MapPin size={18} className="text-brand-caramel shrink-0 mt-1" />
                <span className="text-sm font-light leading-relaxed group-hover:text-brand-cream transition-colors">
                  Rabat & Témara,<br />
                  Maroc
                </span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/50 group">
                <Phone size={18} className="text-brand-caramel shrink-0" />
                <span className="text-sm font-light group-hover:text-brand-cream transition-colors">+212 6 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/50 group">
                <Mail size={18} className="text-brand-caramel shrink-0" />
                <span className="text-sm font-light group-hover:text-brand-cream transition-colors">contact@zeyssweetness.com</span>
              </li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Disponibilité</h4>
            <p className="text-brand-cream/50 font-light text-sm leading-relaxed italic">
              Commandes sur mesure 48h à l'avance. Livraison privée sur Rabat et Témara pour garantir la fraîcheur.
            </p>
            <div className="pt-4">
              <a
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-3 text-brand-caramel text-[10px] uppercase tracking-[0.2em] font-bold border-b border-brand-caramel/30 pb-2 hover:text-brand-rose hover:border-brand-rose transition-all duration-500"
              >
                Réservation Prioritaire
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/20 text-[9px] uppercase tracking-[0.3em] font-bold">
          <span>© 2024 Zey's Sweetness. Artisans de Douceurs.</span>
          <div className="flex gap-12">
            <a href="#" className="hover:text-brand-caramel transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-brand-caramel transition-colors">Conditions de Vente</a>
          </div>
        </div>
      </div>

      {/* Editorial Watermark */}
      <div className="absolute left-6 bottom-6 vertical-text text-[8px] uppercase tracking-[1em] text-brand-cream/5 font-bold pointer-events-none">
        Handcrafted Excellence
      </div>
    </footer>
  );
};

const ArrowRight = ({ size, className }: { size: number, className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

export default Footer;
