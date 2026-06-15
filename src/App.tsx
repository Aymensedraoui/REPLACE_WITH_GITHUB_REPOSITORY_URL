import { motion, useReducedMotion } from 'framer-motion';
import { Phone } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';

function App() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black bg-grain">
      <Navbar />

      <main>
        <Hero />

        <Products />

        {/* About Section - Editorial Spread */}
        <section id="story" className="py-40 md:py-60 px-6 relative overflow-hidden">
          {/* Decorative background text */}
          {!shouldReduceMotion && (
            <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[20rem] md:text-[30rem] font-serif font-bold text-white/[0.02] whitespace-nowrap pointer-events-none select-none">
              HERITAGE HERITAGE
            </div>
          )}

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] md:text-xs mb-8 block font-bold">L'Essence de Zey's</span>
              <h2 className="text-5xl md:text-8xl font-serif text-brand-cream mb-12 leading-[1.1]">
                Où la tradition <br />
                <span className="italic text-brand-caramel">rencontre l'exception</span>
              </h2>
              <div className="space-y-8 max-w-xl">
                <p className="text-xl md:text-2xl text-brand-cream/70 font-light leading-relaxed">
                  Né au cœur de Rabat, Zey's Sweetness est le fruit d'une passion pour l'excellence et le goût authentique.
                </p>
                <p className="text-lg text-brand-cream/50 font-light leading-relaxed">
                  Chaque douceur est un hommage à l'artisanat marocain, réinventé avec une touche de luxe contemporain. Nous sélectionnons uniquement les ingrédients les plus rares pour créer des moments d'exception.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] lg:aspect-square"
            >
              <div className="absolute inset-0 border border-brand-caramel/20 rounded-[3rem] translate-x-8 translate-y-8 -z-10" />
              <div className="w-full h-full glass-card rounded-[3rem] overflow-hidden p-4">
                <img
                  src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=1200"
                  alt="Artisanal Process"
                  className="w-full h-full object-cover rounded-[2rem] grayscale-[0.3] hover:grayscale-0 transition-all duration-1000"
                />
              </div>

              {/* Floating stats on image */}
              <div className="absolute -bottom-10 -left-10 grid grid-cols-2 gap-4">
                {[
                  { label: 'Artisanal', value: '100%' },
                  { label: 'Ingrédients', value: 'Premium' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + (i * 0.2) }}
                    className="glass-card px-8 py-6 rounded-2xl border-white/10"
                  >
                    <div className="text-brand-caramel font-serif text-2xl mb-1">{stat.value}</div>
                    <div className="text-brand-cream/40 text-[9px] uppercase tracking-[0.2em] font-bold">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Global Stats Bar */}
        <section className="py-20 border-y border-white/5 bg-white/[0.01]">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 md:gap-32">
            {[
              { label: 'Fait Main', value: 'Rabat' },
              { label: 'Cadeau Idéal', value: 'Unique' },
              { label: 'Livraison', value: 'Express' },
              { label: 'Savoir-Faire', value: 'Ancestral' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="text-brand-caramel font-serif text-3xl mb-2 group-hover:scale-110 transition-transform duration-500">{stat.value}</div>
                <div className="text-brand-cream/30 text-[10px] uppercase tracking-[0.3em] font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Final CTA Section - Cinematic Conversion */}
        <section className="py-40 md:py-60 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,142,94,0.08),transparent_70%)] pointer-events-none" />

          <div className="max-w-5xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-12 md:p-32 rounded-[4rem] text-center relative overflow-hidden group border-white/5"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-caramel/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

              {!shouldReduceMotion && (
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1]
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                  className="absolute -top-20 -right-20 w-80 h-80 bg-brand-caramel rounded-full blur-[100px] pointer-events-none"
                />
              )}

              <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] md:text-xs mb-10 block font-bold">Votre Voyage Commence Ici</span>

              <h2 className="text-4xl md:text-8xl font-serif text-brand-cream mb-12 leading-tight">
                Prêt pour une expérience <br />
                <span className="italic text-brand-caramel text-glow">exceptionnelle ?</span>
              </h2>

              <p className="text-brand-cream/50 mb-16 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
                Que ce soit pour un cadeau prestigieux ou pour sublimer vos moments de fête, nous créons des émotions sur mesure.
              </p>

              <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                <motion.a
                  href="https://wa.me/212600000000"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  className="luxury-button-primary inline-flex items-center gap-4 shadow-2xl"
                >
                  <Phone size={20} />
                  <span>Démarrer votre commande</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Scroll to Top Shadow */}
      <div className="fixed bottom-0 left-0 w-full h-32 bg-gradient-to-t from-luxury-black to-transparent pointer-events-none z-40 opacity-60" />
    </div>
  );
}

export default App;
