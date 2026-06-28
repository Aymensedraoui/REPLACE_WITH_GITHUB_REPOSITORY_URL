import React from 'react';
import { Instagram, Phone } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-40 pb-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 mb-32">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-12">
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold tracking-tighter text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.5em] text-brand-caramel/60 mt-2 font-bold">
                Maison de douceurs — Rabat
              </span>
            </div>

            <p className="text-brand-cream/40 font-light leading-relaxed max-w-sm text-lg italic">
              "L'art de transformer des ingrédients nobles en moments d'exception. Une signature artisanale marocaine."
            </p>

            <div className="flex gap-6">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Phone, href: WHATSAPP_LINK, label: "WhatsApp" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="group flex items-center gap-3 text-brand-cream/40 hover:text-brand-caramel transition-colors"
                  aria-label={social.label}
                >
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-caramel transition-colors">
                    <social.icon size={18} strokeWidth={1.5} />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1" />

          {/* Conciergerie Column */}
          <div className="md:col-span-3 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Conciergerie</h4>
            <ul className="space-y-6">
              <li className="flex flex-col gap-1">
                <span className="text-brand-cream/30 text-[10px] uppercase tracking-widest font-bold">Localisation</span>
                <span className="text-brand-cream/70 font-light">Rabat & Témara, Maroc</span>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-brand-cream/30 text-[10px] uppercase tracking-widest font-bold">Contact Direct</span>
                <a href={WHATSAPP_LINK} className="text-brand-cream/70 font-light hover:text-brand-caramel transition-colors">+212 6 00 00 00 00</a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-brand-cream/30 text-[10px] uppercase tracking-widest font-bold">Email</span>
                <span className="text-brand-cream/70 font-light">contact@zeyssweetness.com</span>
              </li>
            </ul>
          </div>

          {/* Availability Column */}
          <div className="md:col-span-3 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Disponibilité</h4>
            <div className="space-y-6 text-brand-cream/70 font-light">
              <p>Commandes sur mesure 48h à l'avance.</p>
              <p>Livraison privée à Rabat, Témara et environs.</p>
              <div className="pt-4">
                <a
                  href={WHATSAPP_LINK}
                  className="inline-block border-b border-brand-caramel/30 text-brand-caramel pb-2 hover:border-brand-caramel transition-all text-sm tracking-wide"
                >
                  Démarrer une conversation
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Bottom */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="text-brand-cream/20 text-[9px] uppercase tracking-[0.4em] font-bold">
            © 2024 Zey's Sweetness. Excellence Artisanal.
          </span>
          <div className="flex gap-12 text-brand-cream/20 text-[9px] uppercase tracking-[0.4em] font-bold">
            <a href="#" className="hover:text-brand-caramel transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-brand-caramel transition-colors">Mentions Légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
