import React from 'react';
import { MapPin, Phone, Mail, Instagram, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-40 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute bottom-0 right-0 opacity-[0.03] pointer-events-none translate-y-1/2 translate-x-1/4">
        <span className="text-[400px] font-serif italic select-none">Zey's</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
          <div className="lg:col-span-5 space-y-12">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-caramel rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(198,142,94,0.4)]">
                <span className="text-luxury-black font-serif font-bold text-2xl">Z</span>
              </div>
              <span className="text-4xl font-serif font-bold tracking-tighter text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
              </span>
            </div>

            <p className="text-brand-cream/40 font-light text-xl leading-relaxed max-w-md">
              L'excellence de la pâtisserie artisanale marocaine,
              confectionnée avec passion à Rabat & Témara.
            </p>

            <div className="flex gap-6">
              {[
                { icon: Instagram, href: '#' },
                { icon: Phone, href: 'https://wa.me/212600000000' }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -5, backgroundColor: '#C68E5E', color: '#0A0A0A' }}
                  className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-brand-cream transition-all duration-500"
                >
                  <social.icon size={22} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.4em] text-[10px] font-bold">Contact & Localisation</h4>
            <ul className="space-y-8">
              {[
                { icon: MapPin, text: 'Rabat & Témara, Maroc' },
                { icon: Phone, text: '+212 6 00 00 00 00' },
                { icon: Mail, text: 'maison@zeyssweetness.com' }
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-5 text-brand-cream/60 group cursor-default">
                  <item.icon size={20} className="text-brand-caramel/40 group-hover:text-brand-caramel transition-colors" />
                  <span className="text-lg font-light group-hover:text-brand-cream transition-colors">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.4em] text-[10px] font-bold">Horaires & Commandes</h4>
            <div className="space-y-6">
              <p className="text-brand-cream/50 text-lg font-light leading-relaxed">
                Chaque pièce est unique. Commandes sur mesure minimum 48h à l'avance pour garantir une fraîcheur optimale.
              </p>
              <a
                href="https://wa.me/212600000000"
                className="inline-flex items-center gap-3 text-brand-caramel group text-lg"
              >
                <span className="border-b border-brand-caramel/30 pb-1 group-hover:border-brand-caramel transition-all">Démarrer une conversation WhatsApp</span>
                <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-brand-cream/20 text-[10px] uppercase tracking-[0.3em] font-medium text-center md:text-left">
            © 2024 Zey's Sweetness. L'art de la haute pâtisserie marocaine.
          </p>
          <div className="flex gap-12">
            {['Privacy Policy', 'Terms of Service'].map((link) => (
              <a key={link} href="#" className="text-brand-cream/20 hover:text-brand-caramel transition-colors text-[10px] uppercase tracking-[0.3em] font-medium">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
