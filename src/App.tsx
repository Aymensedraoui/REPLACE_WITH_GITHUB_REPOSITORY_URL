import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import { LUXURY_EASE, WHATSAPP_LINK } from './lib/constants';

function App() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black luxury-gradient-bg">
      <div className="grain-texture animate-grain" />

      <Navbar />

      <main>
        <Hero />
        <Products />

        {/* Story Section */}
        <section id="story" className="py-32 md:py-48 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: LUXURY_EASE }}
                className="relative"
              >
                <div className="aspect-[3/4] relative z-10 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=1000"
                    alt="Artisanal process"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  />
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-12 -right-12 w-64 h-64 border border-brand-caramel/20 z-0" />
                <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-brand-caramel/5 blur-3xl z-0" />
                <div className="absolute top-1/2 -right-20 hidden xl:block">
                  <span className="vertical-text text-[10px] uppercase tracking-[1em] text-brand-caramel/40">Excellence Traditionnelle</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: LUXURY_EASE, delay: 0.2 }}
                className="space-y-12"
              >
                <div>
                  <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-bold">Notre Héritage</span>
                  <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-10 leading-tight italic">
                    Où la tradition rencontre <br />
                    <span className="text-brand-caramel not-italic">la modernité</span>
                  </h2>
                  <p className="text-lg md:text-xl text-brand-cream/60 font-light leading-relaxed mb-12">
                    Né à Rabat, Zey's Sweetness est le fruit d'une passion dévouée pour l'excellence et le goût authentique.
                    Chaque douceur est un hommage à l'artisanat marocain, réinventé avec une précision contemporaine pour les palais les plus exigeants.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-12 border-t border-white/5 pt-12">
                  {[
                    { label: 'Artisanal', value: '100%', desc: 'Confectionné à la main' },
                    { label: 'Ingrédients', value: 'Élite', desc: 'Sélection rigoureuse' },
                    { label: 'Localisation', value: 'Rabat', desc: 'Fait avec amour' },
                    { label: 'Expérience', value: 'Unique', desc: 'Cadeau d\'exception' },
                  ].map((stat, i) => (
                    <div key={i} className="space-y-2">
                      <div className="text-brand-caramel font-serif text-3xl">{stat.value}</div>
                      <div className="text-brand-cream uppercase tracking-[0.2em] text-[10px] font-bold">{stat.label}</div>
                      <div className="text-brand-cream/30 text-[9px] uppercase tracking-wider">{stat.desc}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Cinematic Final CTA */}
        <section className="py-32 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: LUXURY_EASE }}
              className="glass-card rounded-[60px] p-12 md:p-32 text-center relative overflow-hidden group"
            >
              {/* Background Accent */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.08),transparent)] pointer-events-none" />
              <motion.div
                animate={shouldReduceMotion ? {} : {
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(198,142,94,0.05),transparent_50%)] pointer-events-none"
              />

              <div className="relative z-10 max-w-3xl mx-auto">
                <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-8 block font-bold">L'Expérience Zey's</span>
                <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-10 leading-[1.1]">
                  Prêt pour une rencontre <br className="hidden md:block" />
                  <span className="italic text-brand-caramel">exceptionnelle ?</span>
                </h2>
                <p className="text-brand-cream/50 mb-16 text-lg font-light leading-relaxed">
                  Que ce soit pour un événement mémorable ou une attention particulière, nous créons des moments de pur raffinement sur mesure.
                </p>

                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                  <motion.a
                    href={WHATSAPP_LINK}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="luxury-button-primary min-w-[280px]"
                  >
                    Démarrer la commande
                  </motion.a>
                  <a
                    href="#contact"
                    className="text-xs uppercase tracking-[0.4em] font-bold text-brand-cream/60 hover:text-brand-cream transition-colors py-4"
                  >
                    Demander un devis
                  </a>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute bottom-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity duration-1000">
                <span className="font-serif text-8xl md:text-[200px] select-none italic text-brand-caramel">Z</span>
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
