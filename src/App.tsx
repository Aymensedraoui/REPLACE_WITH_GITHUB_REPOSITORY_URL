import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { LUXURY_EASE, WHATSAPP_LINK } from './lib/constants';

function App() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream selection:bg-brand-caramel selection:text-luxury-black relative">
      <GrainTexture />
      <Navbar />

      <main>
        <Hero />

        <Products />

        {/* Story Section */}
        <section id="story" className="py-40 px-6 relative overflow-hidden">
          {/* Background Accents */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-brand-caramel/5 rounded-full blur-[100px]" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: LUXURY_EASE }}
              className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-10 block font-bold"
            >
              Notre Héritage
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE, delay: 0.2 }}
              className="text-5xl md:text-8xl font-serif text-brand-cream mb-16 leading-[1.1] italic tracking-tighter"
            >
              Où la tradition rencontre <br />
              <span className="text-brand-caramel not-italic">la modernité</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE, delay: 0.4 }}
              className="text-xl md:text-3xl text-brand-cream/70 font-light leading-relaxed mb-24 max-w-3xl mx-auto"
            >
              Né à Rabat, Zey's Sweetness est le fruit d'une passion pour l'excellence.
              Chaque douceur est un hommage à l'artisanat marocain, réinventé avec une touche de luxe contemporain pour les palais les plus exigeants.
            </motion.p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
              {[
                { label: 'Artisanal', value: '100%' },
                { label: 'Ingrédients', value: 'Élite' },
                { label: 'Origine', value: 'Rabat' },
                { label: 'Expérience', value: 'Unique' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: LUXURY_EASE, delay: 0.6 + i * 0.1 }}
                  className="space-y-3"
                >
                  <div className="text-brand-caramel font-serif text-3xl md:text-4xl">{stat.value}</div>
                  <div className="text-brand-cream/30 text-[9px] uppercase tracking-[0.3em] font-bold">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-40 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: LUXURY_EASE }}
              className="glass-card p-16 md:p-32 rounded-[60px] text-center relative overflow-hidden group"
            >
              {!shouldReduceMotion && (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.15),transparent_70%)] group-hover:scale-110 transition-transform duration-[3s] pointer-events-none" />
              )}

              <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-10 relative z-10 leading-tight">
                Prêt pour une expérience <br className="hidden md:block" />
                <span className="italic text-brand-caramel font-normal">exceptionnelle ?</span>
              </h2>

              <p className="text-brand-cream/50 mb-16 max-w-xl mx-auto relative z-10 text-lg font-light leading-relaxed">
                Que ce soit pour un cadeau prestigieux ou pour un moment de plaisir personnel, nous créons l'inoubliable.
              </p>

              <motion.a
                href={WHATSAPP_LINK}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="luxury-button-primary inline-flex items-center gap-4 relative z-10 text-xs shadow-2xl shadow-brand-caramel/20"
              >
                Contactez notre Conciergerie WhatsApp
              </motion.a>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
