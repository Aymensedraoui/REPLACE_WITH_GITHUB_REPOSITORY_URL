import React from 'react';
import { MapPin, Phone, Mail, Instagram, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-luxury-black pt-40 pb-16 px-6 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-brand-caramel/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
          <div className="lg:col-span-5 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-3xl md:text-4xl font-serif font-bold tracking-tighter text-brand-cream">
                ZEY'S <span className="text-brand-caramel italic">Sweetness</span>
              </span>
              <p className="mt-8 text-brand-cream/40 font-light leading-relaxed max-w-sm text-lg">
                Redéfinir le luxe à travers l'art de la pâtisserie artisanale. <br />
                Chaque bouchée est un voyage sensoriel unique.
              </p>
            </motion.div>

            <div className="flex gap-6">
              {[
                { icon: <Instagram size={20} />, href: "#" },
                { icon: <Phone size={20} />, href: "https://wa.me/212600000000" },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-caramel hover:text-luxury-black hover:border-brand-caramel transition-all duration-500"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-brand-cream/60 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-brand-caramel/40 transition-colors">
                  <MapPin size={16} className="text-brand-caramel" />
                </div>
                <div className="pt-1">
                  <p className="text-xs uppercase tracking-widest text-brand-cream/40 mb-1">Localisation</p>
                  <span className="text-brand-cream group-hover:text-brand-caramel transition-colors">Rabat & Témara, Maroc</span>
                </div>
              </li>
              <li className="flex items-start gap-4 text-brand-cream/60 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-brand-caramel/40 transition-colors">
                  <Phone size={16} className="text-brand-caramel" />
                </div>
                <div className="pt-1">
                  <p className="text-xs uppercase tracking-widest text-brand-cream/40 mb-1">WhatsApp</p>
                  <span className="text-brand-cream group-hover:text-brand-caramel transition-colors">+212 6 00 00 00 00</span>
                </div>
              </li>
              <li className="flex items-start gap-4 text-brand-cream/60 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-brand-caramel/40 transition-colors">
                  <Mail size={16} className="text-brand-caramel" />
                </div>
                <div className="pt-1">
                  <p className="text-xs uppercase tracking-widest text-brand-cream/40 mb-1">Email</p>
                  <span className="text-brand-cream group-hover:text-brand-caramel transition-colors text-sm">contact@zeyssweetness.com</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-10">
            <h4 className="text-brand-caramel uppercase tracking-[0.3em] text-[10px] font-bold">Expérience</h4>
            <div className="glass-card p-8 rounded-3xl space-y-6">
              <p className="text-brand-cream/60 leading-relaxed italic font-light">
                "Commandes sur mesure 48h à l'avance pour garantir une fraîcheur absolue."
              </p>
              <motion.a
                href="https://wa.me/212600000000"
                whileHover={{ x: 5 }}
                className="flex items-center justify-between text-brand-caramel font-bold text-xs uppercase tracking-widest group"
              >
                <span>Démarrer une conversation</span>
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.a>
            </div>
            <div className="pt-4 px-2">
              <p className="text-[10px] uppercase tracking-[0.2em] text-brand-cream/30">Livraison à domicile sur Rabat & Témara</p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-brand-cream/20 text-[9px] uppercase tracking-[0.3em] font-medium">
          <span>© 2024 Zey's Sweetness — Maison de douceurs.</span>
          <div className="flex gap-10">
            <a href="#" className="hover:text-brand-caramel transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-brand-caramel transition-colors">Mentions Légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
