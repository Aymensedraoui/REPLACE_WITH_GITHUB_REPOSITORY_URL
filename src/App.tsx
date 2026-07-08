import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { WHATSAPP_LINK, LUXURY_EASE } from './lib/constants';

function App() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />

      <main>
        <Hero />

        <Products />

        {/* About Section - Storytelling */}
        <section id="story" className="py-48 px-6 relative overflow-hidden">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: LUXURY_EASE }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-[40px] overflow-hidden glass-card">
                  <img
                    src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=1000"
                    alt="Artisanal Process"
                    className="w-full h-full object-cover opacity-60 scale-110 hover:scale-100 transition-transform duration-[3s]"
                  />
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-brand-caramel/10 rounded-full blur-3xl pointer-events-none" />
              </motion.div>

              <div className="space-y-12">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: LUXURY_EASE }}
                >
                  <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-bold">Notre Héritage</span>
                  <h2 className="text-5xl md:text-7xl font-serif text-brand-cream mb-8 leading-[1.1]">
                    Où la tradition rencontre <br />
                    <span className="italic text-brand-caramel">la modernité</span>
                  </h2>
                  <p className="text-xl text-brand-cream/60 font-light leading-relaxed mb-12">
                    Né à Rabat, Zey's Sweetness est le fruit d'une passion pour l'excellence et le goût authentique.
                    Chaque douceur est un hommage à l'artisanat marocain, réinventé avec une touche de luxe contemporain pour les palais les plus exigeants.
                  </p>
                </motion.div>

                <div className="grid grid-cols-2 gap-12">
                  {[
                    { label: 'Artisanat', value: '100% Main' },
                    { label: 'Ingrédients', value: 'Premium' },
                    { label: 'Origine', value: 'Rabat' },
                    { label: 'Expérience', value: 'Unique' },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.5, duration: 0.8 }}
                      className="space-y-2 border-l border-brand-caramel/20 pl-6"
                    >
                      <div className="text-brand-caramel font-serif text-2xl">{stat.value}</div>
                      <div className="text-brand-cream/40 text-[9px] uppercase tracking-[0.2em] font-bold">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Parallax decorative text */}
          <motion.div
            style={{ x: shouldReduceMotion ? 0 : "-20%" }}
            animate={{ x: shouldReduceMotion ? 0 : "20%" }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            className="absolute -bottom-20 left-0 text-[20vh] font-serif text-white/[0.02] whitespace-nowrap pointer-events-none select-none italic"
          >
            Maison de douceurs artisanale — Rabat & Témara
          </motion.div>
        </section>

        {/* CTA Section - Final Conversion */}
        <section className="py-48 px-6 bg-gradient-to-b from-transparent to-luxury-dark/50 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: LUXURY_EASE }}
              className="glass-card p-12 md:p-32 rounded-[60px] text-center relative overflow-hidden border-brand-caramel/10"
            >
              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(198,142,94,0.1),transparent_70%)] pointer-events-none" />

              <div className="relative z-10">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-8 block font-bold"
                >
                  Réservation & Conciergerie
                </motion.span>
                <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-12 leading-tight">
                  Prêt pour une expérience <br className="hidden md:block" />
                  <span className="italic text-brand-caramel">exceptionnelle ?</span>
                </h2>
                <p className="text-brand-cream/50 mb-16 max-w-xl mx-auto text-lg font-light leading-relaxed">
                  Que ce soit pour un événement privé, un cadeau d'exception ou pour votre plaisir personnel,
                  notre maison s'occupe de chaque détail.
                </p>
                <motion.a
                  href={WHATSAPP_LINK}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="luxury-button-primary inline-flex items-center gap-4 px-12 py-5"
                >
                  <span className="text-sm uppercase tracking-[0.2em] font-bold">Démarrer une conversation</span>
                </motion.a>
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
