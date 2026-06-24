import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { motion } from 'framer-motion';
import { WHATSAPP_LINK, LUXURY_EASE } from './lib/constants';

function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* Story Section */}
        <section id="story" className="py-48 px-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_10%_20%,rgba(198,142,94,0.05),transparent_50%)]" />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: LUXURY_EASE }}
              className="lg:col-span-5 relative"
            >
              <div className="aspect-[3/4] overflow-hidden glass-card relative group">
                <img
                  src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=1200"
                  alt="Artisanal creation"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-1000 group-hover:scale-105 transition-transform duration-[2s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 to-transparent" />
                <div className="absolute bottom-10 left-10">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-brand-caramel font-bold mb-2 block">Rabat & Témara</span>
                  <p className="text-2xl font-serif italic">L'excellence au cœur du Maroc</p>
                </div>
              </div>

              {/* Decorative vertical text */}
              <div className="absolute -right-12 top-1/2 -translate-y-1/2 hidden xl:block">
                <span className="vertical-text text-[10px] uppercase tracking-[0.6em] text-brand-caramel/20 font-bold">
                  Héritage — Tradition — Modernité
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: LUXURY_EASE, delay: 0.2 }}
              className="lg:col-span-7 space-y-12"
            >
              <div className="space-y-6">
                <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold block">Notre Héritage</span>
                <h2 className="text-5xl md:text-8xl font-serif text-brand-cream leading-[1.1]">
                  L'Âme de <br />
                  <span className="italic text-brand-caramel">l'Artisanat</span>
                </h2>
              </div>

              <div className="space-y-8">
                <p className="text-xl md:text-2xl text-brand-cream/70 font-light leading-relaxed">
                  Né de la passion pour le goût authentique, <span className="text-brand-cream font-medium">Zey's Sweetness</span> réinvente les classiques de la pâtisserie avec une précision chirurgicale et des ingrédients d'exception.
                </p>
                <p className="text-lg text-brand-cream/50 font-light leading-relaxed max-w-2xl">
                  Chaque création est une invitation au voyage, un équilibre subtil entre la richesse des terroirs marocains et l'élégance du design contemporain. Nous ne faisons pas de simples gâteaux ; nous créons des souvenirs gustatifs.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-12 border-t border-white/5">
                {[
                  { label: 'Artisanal', value: '100%' },
                  { label: 'Ingrédients', value: 'Élite' },
                  { label: 'Fait Main', value: 'Unique' },
                  { label: 'Livraison', value: 'Rabat' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="space-y-3"
                  >
                    <div className="text-brand-caramel font-serif text-3xl">{stat.value}</div>
                    <div className="text-brand-cream/30 text-[9px] uppercase tracking-[0.3em] font-bold">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-48 px-6 bg-gradient-to-b from-transparent to-luxury-dark/30 relative overflow-hidden">
          {/* Animated background highlights */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-caramel/5 blur-[120px] rounded-full animate-subtle-pulse pointer-events-none" />

          <div className="max-w-5xl mx-auto glass-card p-16 md:p-32 rounded-[60px] text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(198,142,94,0.1),transparent_70%)] opacity-50" />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
              className="relative z-10 space-y-10"
            >
              <div className="flex flex-col items-center gap-6">
                <div className="w-16 h-px bg-brand-caramel/50" />
                <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] font-bold">L'Invitation</span>
              </div>

              <h2 className="text-4xl md:text-7xl font-serif text-brand-cream leading-tight">
                Offrez-vous un moment <br className="hidden md:block" />
                <span className="italic text-brand-caramel text-5xl md:text-8xl block mt-4">Hors du Temps</span>
              </h2>

              <p className="text-brand-cream/50 text-xl max-w-2xl mx-auto font-light leading-relaxed italic">
                "Parce que chaque occasion mérite une touche de perfection faite main."
              </p>

              <div className="pt-8">
                <motion.a
                  href={WHATSAPP_LINK}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  className="luxury-button-primary inline-flex items-center gap-6 shadow-[0_0_40px_rgba(198,142,94,0.15)] hover:shadow-[0_0_60px_rgba(198,142,94,0.3)] transition-all duration-700"
                >
                  <span>Démarrer une commande</span>
                  <div className="w-8 h-px bg-luxury-black/30 group-hover:w-12 transition-all duration-500" />
                </motion.a>
              </div>
            </motion.div>

            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-20 h-20 border-t border-l border-brand-caramel/20 rounded-tl-[60px]" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-brand-caramel/20 rounded-br-[60px]" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
