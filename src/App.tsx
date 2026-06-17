import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, Star } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';

function App() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black relative">
      <div className="grain-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section - Notre Héritage */}
        <section id="story" className="py-48 px-6 relative overflow-hidden">
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-caramel/20 to-transparent pointer-events-none" />

          <div className="luxury-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="aspect-square rounded-[40px] overflow-hidden glass-card p-4">
                  <div className="w-full h-full rounded-[30px] overflow-hidden relative">
                    <img
                      src="https://images.unsplash.com/photo-1558961359-1d99283f085c?auto=format&fit=crop&q=80&w=1200"
                      alt="Artisanal Process"
                      className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent" />
                  </div>
                </div>
                {/* Floating Badge */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-8 -right-8 glass-card p-8 rounded-2xl flex flex-col items-center gap-3"
                >
                  <Star className="text-brand-caramel fill-brand-caramel" size={24} />
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-cream">Qualité Élite</span>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="space-y-12"
              >
                <div className="space-y-6">
                  <span className="text-brand-caramel tracking-[0.4em] uppercase text-xs font-bold block">Notre Héritage</span>
                  <h2 className="text-5xl md:text-7xl font-serif text-brand-cream leading-[1.1] italic">
                    Où le temps <br />
                    <span className="not-italic text-brand-caramel">s'arrête pour savourer</span>
                  </h2>
                </div>

                <p className="text-xl text-brand-cream/60 font-light leading-relaxed">
                  Né au cœur de Rabat, Zey's Sweetness est le fruit d'une quête obsessionnelle de la perfection.
                  Chaque création est une symphonie de saveurs, un hommage à l'artisanat marocain sublimé par des ingrédients d'exception.
                </p>

                <div className="grid grid-cols-2 gap-12 pt-8">
                  {[
                    { label: 'Artisanat', value: '100% Main' },
                    { label: 'Ingrédients', value: 'Premium' },
                    { label: 'Rabat & Témara', value: 'Livraison' },
                    { label: 'Coffrets', value: 'Luxe' },
                  ].map((stat, i) => (
                    <div key={i} className="space-y-3 border-l border-brand-caramel/30 pl-6">
                      <div className="text-brand-cream font-serif text-2xl italic">{stat.value}</div>
                      <div className="text-brand-caramel/60 text-[10px] uppercase tracking-[0.3em] font-bold">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-48 px-6 relative">
          <div className="luxury-container">
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-[60px] p-12 md:p-32 text-center relative overflow-hidden group"
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.15),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

              <div className="relative z-10 space-y-12">
                <motion.div
                  initial={{ scale: 0.9 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1 }}
                >
                  <h2 className="text-4xl md:text-8xl font-serif text-brand-cream leading-tight mb-8">
                    Une Expérience <br className="hidden md:block" />
                    <span className="italic text-brand-caramel">Mémorable Vous Attend</span>
                  </h2>
                  <p className="text-brand-cream/50 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
                    Que ce soit pour un événement privé à Rabat ou un cadeau d'exception, laissez-nous orchestrer vos moments de douceur.
                  </p>
                </motion.div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                  <motion.a
                    href="https://wa.me/212600000000"
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="luxury-button-primary flex items-center gap-4 px-12 py-6 text-sm"
                  >
                    <MessageCircle size={20} />
                    <span>Conversation WhatsApp</span>
                  </motion.a>
                </div>

                <p className="text-[10px] uppercase tracking-[0.5em] text-brand-cream/30 font-bold">
                  Sur mesure · Livraison Premium · Rabat & Témara
                </p>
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
