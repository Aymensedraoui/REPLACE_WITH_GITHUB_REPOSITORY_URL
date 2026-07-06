import React from 'react';
import { MapPin, Phone, Mail, Instagram, MessageCircle, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-40 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-brand-caramel/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-10">
            <div className="flex flex-col">
              <span className="text-4xl font-serif font-bold tracking-tighter text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic font-normal">Sweetness</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.5em] text-brand-caramel/50 mt-1">Maison de douceurs</span>
            </div>
            <p className="text-brand-cream/50 font-light leading-relaxed max-w-sm text-lg">
              Une excellence artisanale dédiée à la création de moments d'exception.
              Chaque douceur est façonnée à la main à Rabat avec les meilleurs ingrédients.
            </p>
            <div className="flex gap-6">
              {[
                { icon: Instagram, href: '#' },
                { icon: MessageCircle, href: WHATSAPP_LINK }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-14 h-14 rounded-full border border-white/5 flex items-center justify-center text-brand-cream/60 hover:bg-brand-caramel hover:text-luxury-black hover:border-brand-caramel transition-all duration-500 group"
                >
                  <social.icon size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.4em] text-[10px] font-bold">Conciergerie</h4>
            <ul className="space-y-8">
              <li className="flex items-start gap-4 text-brand-cream/70 group cursor-default">
                <MapPin size={20} className="text-brand-caramel/40 shrink-0 group-hover:text-brand-caramel transition-colors" />
                <div className="space-y-1">
                  <span className="block font-medium">Boutique & Atelier</span>
                  <span className="text-sm font-light text-brand-cream/40">Rabat & Témara, Maroc</span>
                </div>
              </li>
              <li className="flex items-start gap-4 text-brand-cream/70 group">
                <Phone size={20} className="text-brand-caramel/40 shrink-0 group-hover:text-brand-caramel transition-colors" />
                <div className="space-y-1">
                  <span className="block font-medium">Téléphone</span>
                  <a href="tel:+212600000000" className="text-sm font-light text-brand-cream/40 hover:text-brand-caramel transition-colors">+212 6 00 00 00 00</a>
                </div>
              </li>
              <li className="flex items-start gap-4 text-brand-cream/70 group">
                <Mail size={20} className="text-brand-caramel/40 shrink-0 group-hover:text-brand-caramel transition-colors" />
                <div className="space-y-1">
                  <span className="block font-medium">Email</span>
                  <a href="mailto:contact@zeyssweetness.com" className="text-sm font-light text-brand-cream/40 hover:text-brand-caramel transition-colors">contact@zeyssweetness.com</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Availability Column */}
          <div className="lg:col-span-4 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.4em] text-[10px] font-bold">Disponibilité</h4>
            <div className="space-y-6">
              <p className="text-brand-cream/60 leading-relaxed font-light">
                Pour garantir une fraîcheur optimale, nous acceptons les commandes sur mesure <span className="text-brand-caramel font-medium">48h à l'avance</span>.
              </p>
              <p className="text-sm text-brand-cream/40 italic">
                Livraison exclusive à Rabat, Témara et environs.
              </p>
              <a
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-3 bg-brand-caramel/5 text-brand-caramel px-8 py-4 rounded-full border border-brand-caramel/20 hover:bg-brand-caramel hover:text-luxury-black transition-all duration-500 group"
              >
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Démarrer une commande</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/20 text-[9px] uppercase tracking-[0.4em] font-medium">
          <div className="flex flex-col md:flex-row gap-4 md:gap-12 items-center">
            <span>© 2024 Zey's Sweetness. Perfection Artisanale.</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-brand-caramel transition-colors">Confidentialité</a>
              <a href="#" className="hover:text-brand-caramel transition-colors">Mentions Légales</a>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span>Made in Rabat</span>
            <div className="w-1.5 h-1.5 rounded-full bg-brand-caramel/40" />
            <span>Morocco</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
