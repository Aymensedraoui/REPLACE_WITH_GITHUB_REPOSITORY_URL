import React from 'react';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-caramel/5 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mb-32">
          <div className="space-y-10">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-3xl font-serif font-bold tracking-tighter text-brand-cream block"
            >
              ZEY'S <span className="text-brand-caramel italic font-normal">Sweetness</span>
            </motion.span>
            <p className="editorial-text max-w-xs text-sm">
              Maison de douceurs artisanale spécialisée dans les cookies signatures et dattes farcies premium. L'élégance à la marocaine.
            </p>
            <div className="flex gap-6">
              {[
                { icon: Instagram, href: '#' },
                { icon: Phone, href: 'https://wa.me/212600000000' }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:border-brand-caramel hover:text-luxury-black transition-all duration-500"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Maison & Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group cursor-pointer">
                <MapPin size={20} className="text-brand-caramel shrink-0 transition-transform group-hover:scale-110" />
                <span className="text-brand-cream/60 group-hover:text-brand-cream transition-colors text-sm">Rabat & Témara, Maroc</span>
              </li>
              <li className="flex items-center gap-4 group cursor-pointer">
                <Phone size={20} className="text-brand-caramel shrink-0 transition-transform group-hover:scale-110" />
                <span className="text-brand-cream/60 group-hover:text-brand-cream transition-colors text-sm">+212 6 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-4 group cursor-pointer">
                <Mail size={20} className="text-brand-caramel shrink-0 transition-transform group-hover:scale-110" />
                <span className="text-brand-cream/60 group-hover:text-brand-cream transition-colors text-sm">contact@zeyssweetness.com</span>
              </li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Artisanat sur Mesure</h4>
            <div className="space-y-6">
              <p className="text-brand-cream/60 text-sm leading-relaxed">
                Commandes personnalisées 48h à l'avance. Livraison à domicile sur Rabat et Témara.
              </p>
              <a
                href="https://wa.me/212600000000"
                className="inline-flex items-center gap-3 text-brand-caramel text-[10px] uppercase tracking-[0.2em] font-bold border-b border-brand-caramel/30 pb-2 hover:border-brand-caramel hover:text-brand-cream transition-all duration-500"
              >
                Démarrer une conversation
                <div className="w-8 h-px bg-brand-caramel/50" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/20 text-[9px] uppercase tracking-[0.3em] font-medium">
          <span>© 2024 Zey's Sweetness · Maison de Douceurs</span>
          <div className="flex gap-10">
            <a href="#" className="hover:text-brand-caramel transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-brand-caramel transition-colors">Conditions Générales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
