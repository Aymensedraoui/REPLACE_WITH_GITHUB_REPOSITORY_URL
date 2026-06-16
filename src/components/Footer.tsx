import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, MessageCircle, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-32 pb-12 px-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-caramel/20 to-transparent" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-caramel/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic font-normal">Sweetness</span>
              </span>
              <p className="mt-8 text-brand-cream/50 font-light leading-relaxed max-w-sm text-lg">
                Maison de douceurs artisanale spécialisée dans les cookies signatures et dattes farcies premium à Rabat & Témara.
              </p>
            </motion.div>

            <div className="flex gap-6">
              {[
                { icon: Instagram, href: '#' },
                { icon: MessageCircle, href: 'https://wa.me/212600000000' },
                { icon: Mail, href: 'mailto:contact@zeyssweetness.com' }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="w-14 h-14 rounded-full border border-white/5 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:text-luxury-black hover:border-brand-caramel transition-all duration-500 glass-card"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links / Info */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-10"
            >
              <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Nous Contacter</h4>
              <ul className="space-y-8">
                <li className="flex items-start gap-6 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-caramel group-hover:scale-110 transition-transform duration-500">
                    <MapPin size={18} />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-brand-cream/40 text-[10px] uppercase tracking-widest">Localisation</span>
                    <span className="text-brand-cream/80 font-light">Rabat & Témara, Maroc</span>
                  </div>
                </li>
                <li className="flex items-start gap-6 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-caramel group-hover:scale-110 transition-transform duration-500">
                    <Phone size={18} />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-brand-cream/40 text-[10px] uppercase tracking-widest">WhatsApp</span>
                    <span className="text-brand-cream/80 font-light">+212 6 00 00 00 00</span>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-10"
            >
              <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Newsletter Élite</h4>
              <p className="text-brand-cream/50 font-light leading-relaxed">
                Inscrivez-vous pour recevoir nos nouvelles collections et offres exclusives.
              </p>
              <div className="relative group">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="w-full bg-transparent border-b border-white/10 py-4 text-brand-cream focus:outline-none focus:border-brand-caramel transition-colors font-light"
                />
                <button className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-caramel hover:translate-x-2 transition-transform duration-500">
                  <Send size={18} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-[0.2em] font-medium text-brand-cream/20">
          <div className="flex items-center gap-2">
            <span>© 2024 Zey's Sweetness.</span>
            <span className="italic text-brand-caramel/40">Maison de douceurs d'exception.</span>
          </div>
          <div className="flex gap-12">
            <a href="#" className="hover:text-brand-caramel transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-brand-caramel transition-colors">Conditions Générales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
