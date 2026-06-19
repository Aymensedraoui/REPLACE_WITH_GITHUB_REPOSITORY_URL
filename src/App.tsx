import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';

function App() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
  };

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream selection:bg-brand-caramel selection:text-luxury-black">
      <div className="grain-overlay" />

      <Navbar />

      <main>
        <Hero />

        <Products />

        {/* Editorial Story Section */}
        <section id="story" className="py-48 px-6 relative overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <motion.div
                initial={fadeInUp.initial}
                whileInView={fadeInUp.whileInView}
                viewport={fadeInUp.viewport}
                transition={fadeInUp.transition as any}
                className="relative"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-[40px] glass-card">
                  <img
                    src="https://images.unsplash.com/photo-1558961359-1d99283f085c?auto=format&fit=crop&q=80&w=1200"
                    alt="Artisanal Process"
                    className="w-full h-full object-cover opacity-60 hover:opacity-80 transition-opacity duration-1000"
                  />
                </div>
                <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-brand-caramel/10 blur-[80px] -z-10" />
              </motion.div>

              <div className="space-y-12">
                <motion.div
                  initial={fadeInUp.initial}
                  whileInView={fadeInUp.whileInView}
                  viewport={fadeInUp.viewport}
                  transition={fadeInUp.transition as any}
                >
                  <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold mb-6 block">Notre Héritage</span>
                  <h2 className="text-5xl md:text-7xl font-serif text-brand-cream mb-8 leading-tight italic">
                    L'Artisanat <br />
                    <span className="text-brand-caramel not-italic">Réinventé</span>
                  </h2>
                  <p className="text-xl text-brand-cream/60 font-light leading-relaxed">
                    Né d'une passion absolue pour l'excellence entre Rabat et Témara,
                    Zey's Sweetness transcende la pâtisserie traditionnelle.
                    Chaque création est un hommage à la noblesse des produits et au geste précis.
                  </p>
                </motion.div>

                <div className="grid grid-cols-2 gap-12">
                  {[
                    { label: 'Artisanal', value: '100%', sub: 'Fait main' },
                    { label: 'Ingrédients', value: 'Premium', sub: 'Sélectionnés' },
                    { label: 'Identité', value: 'Rabat', sub: 'Maroc' },
                    { label: 'Expérience', value: 'Elite', sub: 'Sur mesure' },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={fadeInUp.initial}
                      whileInView={fadeInUp.whileInView}
                      viewport={fadeInUp.viewport}
                      transition={{ ...fadeInUp.transition, delay: i * 0.1 } as any}
                      className="space-y-1"
                    >
                      <div className="text-brand-caramel font-serif text-3xl">{stat.value}</div>
                      <div className="text-brand-cream/30 text-[9px] uppercase tracking-[0.2em] font-bold">{stat.label}</div>
                      <div className="text-brand-cream/20 text-[8px] italic">{stat.sub}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-48 px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as any }}
            className="max-w-7xl mx-auto glass-card p-16 md:p-32 rounded-[60px] text-center relative overflow-hidden"
          >
            {/* Background Decorative Circles */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-caramel/5 rounded-full blur-[100px]" />
              <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-cocoa/20 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 space-y-10">
              <motion.h2
                initial={fadeInUp.initial}
                whileInView={fadeInUp.whileInView}
                viewport={fadeInUp.viewport}
                transition={fadeInUp.transition as any}
                className="text-4xl md:text-7xl font-serif text-brand-cream leading-[1.1]"
              >
                Offrez-vous un Moment <br className="hidden md:block" />
                <span className="italic text-brand-caramel text-glow-gold">Inoubliable</span>
              </motion.h2>

              <motion.p
                initial={fadeInUp.initial}
                whileInView={fadeInUp.whileInView}
                viewport={fadeInUp.viewport}
                transition={{ ...fadeInUp.transition, delay: 0.2 } as any}
                className="text-brand-cream/50 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed"
              >
                Pour vos événements prestigieux ou une attention particulière,
                nous créons des compositions qui marquent les esprits.
              </motion.p>

              <motion.div
                initial={fadeInUp.initial}
                whileInView={fadeInUp.whileInView}
                viewport={fadeInUp.viewport}
                transition={{ ...fadeInUp.transition, delay: 0.4 } as any}
                className="pt-6"
              >
                <a
                  href="https://wa.me/212600000000"
                  className="luxury-button-primary inline-flex items-center gap-4 group px-12"
                >
                  <span>Commander sur WhatsApp</span>
                  <div className="w-8 h-px bg-luxury-black/30 group-hover:w-12 transition-all duration-500" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
