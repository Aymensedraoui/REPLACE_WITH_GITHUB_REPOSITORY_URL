import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK, LUXURY_EASE } from './lib/constants';

function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section */}
        <section id="story" className="py-40 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
              className="relative aspect-[4/5] bg-luxury-dark rounded-[2rem] overflow-hidden group"
            >
              <img
                src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=1200"
                alt="Artisan Craftsmanship"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-brand-caramel/10 mix-blend-multiply" />
            </motion.div>

            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: LUXURY_EASE }}
              >
                <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-semibold">Notre Héritage</span>
                <h2 className="text-5xl md:text-7xl font-serif text-brand-cream mb-10 leading-[1.1]">
                  L'Âme de la <br />
                  <span className="italic text-brand-caramel font-light">Tradition</span>
                </h2>
                <p className="text-xl text-brand-cream/60 font-light leading-relaxed mb-12">
                  Né au cœur de Rabat, Zey's Sweetness est le fruit d'une quête insatiable de perfection.
                  Chaque création raconte une histoire — celle d'un savoir-faire ancestral marocain sublimé par une vision contemporaine et audacieuse.
                </p>
                <div className="grid grid-cols-2 gap-12 border-t border-white/5 pt-12">
                  {[
                    { label: 'Artisanat', value: '100% Main' },
                    { label: 'Ingrédients', value: 'Premium' },
                    { label: 'Origine', value: 'Rabat' },
                    { label: 'Expérience', value: 'Unique' },
                  ].map((stat, i) => (
                    <div key={i} className="space-y-2">
                      <div className="text-brand-caramel font-serif text-2xl font-light italic">{stat.value}</div>
                      <div className="text-brand-cream/30 text-[9px] uppercase tracking-[0.3em] font-bold">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-40 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
              className="relative p-12 md:p-32 rounded-[3rem] overflow-hidden text-center border border-white/5 bg-luxury-dark/40 backdrop-blur-sm"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.08),transparent)] pointer-events-none" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="relative z-10"
              >
                <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-10 leading-tight">
                  Prêt pour une Parenthèse <br className="hidden md:block" />
                  <span className="italic text-brand-caramel font-light">Enchantée ?</span>
                </h2>
                <p className="text-brand-cream/50 mb-16 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                  Que ce soit pour un présent d'exception ou une dégustation privée, nous donnons vie à vos envies les plus gourmandes.
                </p>
                <motion.a
                  href={WHATSAPP_LINK}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="luxury-button-primary inline-flex items-center gap-4 px-12 py-6 rounded-none shadow-[0_0_40px_rgba(198,142,94,0.15)] hover:shadow-[0_0_60px_rgba(198,142,94,0.25)] transition-all duration-500"
                >
                  <MessageCircle size={20} />
                  <span className="uppercase tracking-[0.3em] text-xs font-bold">Commander sur WhatsApp</span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
