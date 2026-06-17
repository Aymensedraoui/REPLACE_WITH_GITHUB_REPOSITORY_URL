import React from 'react';
import { MapPin, Phone, Mail, Instagram, MessageCircle, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-luxury-dark pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-brand-caramel/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="luxury-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 lg:gap-24 mb-32">
          <div className="lg:col-span-2 space-y-12">
            <div className="flex flex-col gap-2">
              <span className="text-4xl font-serif font-bold tracking-tight text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
              </span>
              <span className="text-xs uppercase tracking-[0.5em] text-brand-caramel/60 font-semibold italic">Maison de Douceurs d'Exception</span>
            </div>
            <p className="text-brand-cream/40 font-light text-lg leading-relaxed max-w-md">
              Plus qu'une pâtisserie, une signature. Nous créons des moments de pur plaisir, façonnés par la passion et sublimés par le luxe.
            </p>
            <div className="flex gap-6">
              {[
                { icon: Instagram, href: '#' },
                { icon: MessageCircle, href: 'https://wa.me/212600000000' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -5, backgroundColor: 'rgba(198, 142, 94, 1)', color: '#0A0A0A' }}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream transition-all duration-500"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Localisation & Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-brand-cream/60 group cursor-default">
                <MapPin size={18} className="text-brand-caramel/60 group-hover:text-brand-caramel transition-colors shrink-0" />
                <span className="text-sm leading-relaxed transition-colors group-hover:text-brand-cream">Rabat & Témara, <br />Royaume du Maroc</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group cursor-pointer">
                <Phone size={18} className="text-brand-caramel/60 group-hover:text-brand-caramel transition-colors shrink-0" />
                <span className="text-sm transition-colors group-hover:text-brand-cream">+212 6 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-4 text-brand-cream/60 group cursor-pointer">
                <Mail size={18} className="text-brand-caramel/60 group-hover:text-brand-caramel transition-colors shrink-0" />
                <span className="text-sm transition-colors group-hover:text-brand-cream">contact@zeyssweetness.com</span>
              </li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Horaires & Commandes</h4>
            <div className="space-y-6">
              <p className="text-brand-cream/40 text-sm leading-relaxed">
                Nos créations sont limitées pour préserver leur qualité exceptionnelle. Commandes 48h à l'avance.
              </p>
              <motion.a
                href="https://wa.me/212600000000"
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-3 text-brand-caramel text-xs uppercase tracking-[0.2em] font-bold group"
              >
                Commander maintenant
                <MessageCircle size={14} className="transition-transform group-hover:rotate-12" />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] uppercase tracking-[0.4em] font-semibold text-brand-cream/20">
          <span>© 2024 Zey's Sweetness · Tous droits réservés.</span>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-3 text-brand-cream/40 hover:text-brand-caramel transition-colors group"
          >
            Retour en haut
            <div className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center group-hover:border-brand-caramel transition-colors">
              <ArrowUp size={12} />
            </div>
          </button>

          <div className="flex gap-10">
            <a href="#" className="hover:text-brand-cream transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-brand-cream transition-colors">Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
