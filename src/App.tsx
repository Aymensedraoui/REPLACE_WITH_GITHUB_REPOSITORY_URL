import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { motion } from 'framer-motion';
import { LUXURY_EASE, WHATSAPP_LINK } from './lib/constants';

function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section - Editorial Style */}
        <section id="story" className="py-40 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: LUXURY_EASE }}
                className="relative"
              >
                <div className="aspect-[4/5] relative overflow-hidden glass-card">
                  <img
                    src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=800"
                    alt="Artisanal Process"
                    className="w-full h-full object-cover opacity-60 scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-luxury-black via-transparent to-transparent opacity-60" />
                </div>

                {/* Floating label */}
                <div className="absolute -bottom-12 -right-12 hidden md:block glass-card p-8 max-w-[240px]">
                  <p className="text-xs uppercase tracking-ultra-wide text-brand-caramel font-bold mb-4">L'Artisanat Pur</p>
                  <p className="text-sm font-light text-brand-cream/60 leading-relaxed italic">
                    "La patience est l'ingrédient secret de chaque création Zey's."
                  </p>
                </div>
              </motion.div>

              <div className="space-y-12">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: LUXURY_EASE }}
                >
                  <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] font-bold mb-6 block">Notre Héritage</span>
                  <h2 className="text-5xl md:text-7xl font-serif text-brand-cream leading-tight mb-8">
                    Où la tradition <br />
                    <span className="italic text-brand-caramel">devient art</span>
                  </h2>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2, ease: LUXURY_EASE }}
                  className="text-xl md:text-2xl text-brand-cream/60 font-light leading-relaxed italic"
                >
                  Né au cœur de Rabat, Zey's Sweetness est le fruit d'une passion dévorante pour l'excellence et le goût authentique.
                  Chaque douceur est un hommage vibrant à l'artisanat marocain, réinventé avec une élégance contemporaine.
                </motion.p>

                <div className="grid grid-cols-2 gap-12 pt-8">
                  {[
                    { label: 'Artisanal', value: '100%', sub: 'Fait main' },
                    { label: 'Ingrédients', value: 'Prestige', sub: 'Sourcing Élite' },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.4 + i * 0.1, ease: LUXURY_EASE }}
                      className="space-y-2 border-l border-brand-caramel/20 pl-6"
                    >
                      <div className="text-brand-caramel font-serif text-3xl">{stat.value}</div>
                      <div className="text-brand-cream/30 text-[10px] uppercase tracking-ultra-wide font-bold">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Closing CTA - Immersive Style */}
        <section className="py-40 px-6">
          <div className="max-w-7xl mx-auto relative group">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: LUXURY_EASE }}
              className="relative aspect-[21/9] min-h-[500px] overflow-hidden glass-card rounded-[60px] flex items-center justify-center p-12 text-center"
            >
              <img
                src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=2000"
                alt="CTA Background"
                className="absolute inset-0 w-full h-full object-cover opacity-20 transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/80 via-transparent to-luxury-black/80" />

              <div className="relative z-10 max-w-2xl">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5, ease: LUXURY_EASE }}
                  className="text-4xl md:text-7xl font-serif text-brand-cream mb-12"
                >
                  Prêt pour une <br />
                  <span className="italic text-brand-caramel">expérience d'élite ?</span>
                </motion.h2>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.7, ease: LUXURY_EASE }}
                >
                  <a
                    href={WHATSAPP_LINK}
                    className="luxury-button-primary inline-flex items-center gap-6 !px-12 group"
                  >
                    <span>Démarrer une conversation</span>
                    <div className="w-8 h-px bg-luxury-black group-hover:w-12 transition-all duration-500" />
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
