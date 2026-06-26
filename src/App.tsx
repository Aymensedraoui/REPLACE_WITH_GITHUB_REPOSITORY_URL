import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { motion } from 'framer-motion';
import { LUXURY_EASE, WHATSAPP_LINK } from './lib/constants';

function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section - Redesigned for editorial look */}
        <section id="story" className="py-48 px-6 relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-1 hidden md:flex justify-center">
              <span className="vertical-text text-brand-caramel/40 tracking-[0.5em] uppercase text-[10px] font-medium py-12 border-l border-brand-caramel/20">
                L'Artisanat de Luxe — Rabat
              </span>
            </div>

            <div className="md:col-span-6 space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: LUXURY_EASE }}
              >
                <span className="text-brand-caramel tracking-[0.3em] uppercase text-xs mb-8 block font-medium">Notre Héritage</span>
                <h2 className="text-5xl md:text-8xl font-serif text-brand-cream mb-12 leading-[1.1] italic">
                  Où la tradition rencontre <br />
                  <span className="text-brand-caramel not-italic">la modernité</span>
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: LUXURY_EASE, delay: 0.2 }}
                className="text-xl md:text-2xl text-brand-cream/70 font-light leading-relaxed max-w-xl"
              >
                Né au cœur de Rabat, Zey's Sweetness est le fruit d'une passion pour l'excellence et le goût authentique.
                Chaque douceur est un hommage à l'artisanat marocain, réinventé avec une touche de luxe contemporain.
              </motion.p>

              <div className="grid grid-cols-2 gap-12 pt-12">
                {[
                  { label: 'Artisanal', value: '100%' },
                  { label: 'Ingrédients', value: 'Élite' },
                  { label: 'Fait Main', value: 'Rabat' },
                  { label: 'Cadeau', value: 'Unique' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="space-y-4"
                  >
                    <div className="text-brand-caramel font-serif text-3xl">{stat.value}</div>
                    <div className="text-brand-cream/40 text-[10px] uppercase tracking-widest border-t border-white/5 pt-4">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: LUXURY_EASE }}
                className="aspect-[3/4] rounded-2xl overflow-hidden glass-card p-2"
              >
                <img
                  src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800"
                  alt="Crafting luxury sweets"
                  className="w-full h-full object-cover rounded-xl opacity-80"
                />
              </motion.div>
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-brand-caramel/10 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>
        </section>

        {/* CTA Section - Cinematic layout */}
        <section className="py-48 px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="max-w-7xl mx-auto glass-card p-12 md:p-32 rounded-[60px] text-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent)] group-hover:scale-110 transition-transform duration-[3s]" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-12 relative leading-tight">
                Prêt pour une expérience <br className="hidden md:block" />
                <span className="italic text-brand-caramel">exceptionnelle ?</span>
              </h2>
              <p className="text-brand-cream/60 mb-16 max-w-xl mx-auto text-lg font-light">
                Que ce soit pour un cadeau spécial ou pour votre propre plaisir, nous sommes à votre écoute pour créer des moments de douceur inoubliables.
              </p>
              <motion.a
                href={WHATSAPP_LINK}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="luxury-button-primary inline-flex items-center gap-4 px-12 py-6 text-xs"
              >
                Contactez-nous sur WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
