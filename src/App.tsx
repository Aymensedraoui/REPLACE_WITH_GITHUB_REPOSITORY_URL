import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section */}
        <section id="story" className="py-40 px-6 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-caramel/5 rounded-full blur-[100px] -translate-x-1/2" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="section-title">Notre Héritage</span>
              <h2 className="text-5xl md:text-8xl font-serif text-brand-cream mb-16 leading-[1.1] italic">
                Où la tradition rencontre <br />
                <span className="text-brand-caramel not-italic">la modernité</span>
              </h2>
              <p className="max-w-3xl mx-auto editorial-text text-xl md:text-2xl mb-24">
                Né à Rabat, Zey's Sweetness est le fruit d'une passion pour l'excellence et le goût authentique.
                Chaque douceur est un hommage à l'artisanat marocain, réinventé avec une touche de luxe contemporain.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
                {[
                  { label: 'Artisanal', value: '100%' },
                  { label: 'Ingrédients', value: 'Premium' },
                  { label: 'Fait Main', value: 'Rabat' },
                  { label: 'Cadeau', value: 'Unique' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className="group"
                  >
                    <div className="text-brand-caramel font-serif text-3xl md:text-4xl mb-3 group-hover:scale-110 transition-transform duration-500">{stat.value}</div>
                    <div className="text-brand-cream/40 text-[9px] uppercase tracking-[0.3em] font-bold">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-40 px-6 relative">
          <div className="max-w-7xl mx-auto relative">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              className="glass-card p-16 md:p-32 rounded-sm text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent_70%)] pointer-events-none" />

              <div className="relative z-10">
                <motion.h2
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="text-4xl md:text-7xl font-serif text-brand-cream mb-10 leading-tight"
                >
                  Prêt pour une expérience <br className="hidden md:block" />
                  <span className="italic text-brand-caramel">exceptionnelle ?</span>
                </motion.h2>

                <motion.p
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.4 }}
                  className="editorial-text mb-16 max-w-xl mx-auto"
                >
                  Que ce soit pour un cadeau spécial ou pour votre propre plaisir, nous sommes à votre écoute pour créer des moments de douceur inoubliables.
                </motion.p>

                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.6 }}
                >
                  <a
                    href="https://wa.me/212600000000"
                    className="luxury-button-primary inline-flex items-center gap-4 min-w-[280px] justify-center group"
                  >
                    <span>Contactez-nous sur WhatsApp</span>
                    <div className="w-0 h-px bg-luxury-black group-hover:w-8 transition-all duration-500" />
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
