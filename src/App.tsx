import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { LUXURY_EASE, WHATSAPP_LINK } from './lib/constants';
import { MessageCircle } from 'lucide-react';

function App() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />

      <main>
        <Hero />

        <Products />

        {/* Brand Story Section */}
        <section id="story" className="py-40 px-6 relative overflow-hidden bg-luxury-dark/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: LUXURY_EASE }}
                className="relative aspect-square lg:aspect-[4/5] overflow-hidden"
              >
                <img
                  src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=1200"
                  alt="Artisanal process"
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent" />

                {/* Floating Detail */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [0, -20, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-10 -right-10 w-64 h-64 glass-card rounded-full flex items-center justify-center p-12 text-center"
                >
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-caramel">
                    Fait Main à Rabat & Témara
                  </p>
                </motion.div>
              </motion.div>

              <div className="space-y-12">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: LUXURY_EASE }}
                >
                  <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-bold">
                    Notre Héritage
                  </span>
                  <h2 className="text-5xl md:text-7xl font-serif text-brand-cream mb-8 leading-tight">
                    Où la tradition <br />
                    <span className="italic text-brand-caramel">rencontre l'exception</span>
                  </h2>
                  <p className="text-xl text-brand-cream/60 font-light leading-relaxed mb-12">
                    Né à Rabat, Zey's Sweetness est le fruit d'une passion sans compromis pour l'excellence.
                    Chaque douceur est une pièce d'orfèvrerie gustative, mariant les secrets de l'artisanat marocain
                    aux standards les plus élevés de la haute pâtisserie internationale.
                  </p>
                </motion.div>

                <div className="grid grid-cols-2 gap-12">
                  {[
                    { label: 'Artisanal', value: '100%', detail: 'Fabrication locale' },
                    { label: 'Ingrédients', value: 'Premium', detail: 'Sélection mondiale' },
                    { label: 'Identité', value: 'Rabat', detail: 'Fierté marocaine' },
                    { label: 'Expérience', value: 'Unique', detail: 'Service conciergerie' },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1, ease: LUXURY_EASE }}
                      className="space-y-2 group"
                    >
                      <div className="text-brand-caramel font-serif text-3xl group-hover:scale-110 transition-transform duration-500 origin-left">
                        {stat.value}
                      </div>
                      <div>
                        <div className="text-brand-cream font-bold text-[10px] uppercase tracking-[0.2em]">
                          {stat.label}
                        </div>
                        <div className="text-brand-cream/30 text-[8px] uppercase tracking-widest mt-1">
                          {stat.detail}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-40 px-6 bg-gradient-to-b from-transparent to-luxury-dark/50">
          <div className="max-w-5xl mx-auto relative">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
              className="glass-card p-16 md:p-32 rounded-[2px] text-center relative overflow-hidden group"
            >
              {/* Background Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent)] pointer-events-none group-hover:scale-150 transition-transform duration-[3s]" />

              <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-10 relative z-10 leading-tight">
                Écrivons ensemble votre <br />
                <span className="italic text-brand-caramel font-normal">prochain moment de plaisir</span>
              </h2>

              <p className="text-brand-cream/50 mb-16 max-w-xl mx-auto relative z-10 text-lg font-light leading-relaxed">
                Que ce soit pour une célébration privée, un cadeau d'entreprise ou un plaisir personnel, notre conciergerie est à votre entière disposition.
              </p>

              <motion.a
                href={WHATSAPP_LINK}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="luxury-button-primary inline-flex items-center gap-4 relative z-10 px-12 py-6 shadow-2xl"
              >
                <MessageCircle size={22} />
                <span className="uppercase tracking-[0.3em] text-xs font-bold">Contact Conciergerie</span>
              </motion.a>
            </motion.div>

            {/* Decorative elements */}
            <div className="absolute -top-10 -left-10 w-20 h-20 border-l border-t border-brand-caramel/20" />
            <div className="absolute -bottom-10 -right-10 w-20 h-20 border-r border-b border-brand-caramel/20" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
