import { motion, useReducedMotion } from 'framer-motion';
import { Smartphone } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import { LUXURY_EASE } from './lib/constants';

function App() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section */}
        <section id="story" className="py-48 px-6 relative overflow-hidden">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            <div className="lg:col-span-6 relative">
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: shouldReduceMotion ? 0.5 : 1.5, ease: LUXURY_EASE }}
                className="relative aspect-square max-w-2xl overflow-hidden rounded-[40px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1558961359-1d9c2821054b?auto=format&fit=crop&q=80&w=1200"
                  alt="Artisanal Process"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-cocoa/20 mix-blend-multiply" />
              </motion.div>

              <div className="absolute -bottom-12 -right-12 hidden lg:block">
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={shouldReduceMotion ? { rotate: 0 } : { rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="relative w-48 h-48 flex items-center justify-center"
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full text-brand-caramel/20 fill-current">
                    <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                    <text className="text-[8px] uppercase tracking-[0.2em] font-bold">
                      <textPath xlinkHref="#circlePath">
                        Zey's Sweetness • Maison de Douceurs • Rabat • Témara •
                      </textPath>
                    </text>
                  </svg>
                </motion.div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-12">
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 50 }}
                whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: shouldReduceMotion ? 0.5 : 1.5, ease: LUXURY_EASE }}
              >
                <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-bold">Notre Héritage</span>
                <h2 className="text-5xl md:text-7xl font-serif text-brand-cream mb-10 leading-tight italic">
                  Où la tradition rencontre <br />
                  <span className="text-brand-caramel not-italic">la modernité</span>
                </h2>
                <p className="text-xl md:text-2xl text-brand-cream/60 font-light leading-relaxed mb-16 max-w-xl">
                  Né au cœur de Rabat, Zey's Sweetness est le fruit d'une passion pour l'excellence.
                  Chaque douceur est un hommage à l'artisanat marocain, réinventé avec une élégance contemporaine.
                </p>

                <div className="grid grid-cols-2 gap-12">
                  {[
                    { label: 'Artisanal', value: '100%', detail: 'Fait main chaque jour' },
                    { label: 'Ingrédients', value: 'Élite', detail: 'Sélection mondiale' },
                  ].map((stat, i) => (
                    <div key={i} className="space-y-4">
                      <div className="flex items-baseline gap-4">
                        <div className="text-brand-caramel font-serif text-4xl">{stat.value}</div>
                        <div className="text-brand-cream/30 text-[10px] uppercase tracking-widest font-bold">{stat.label}</div>
                      </div>
                      <p className="text-brand-cream/40 text-xs tracking-wide">{stat.detail}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-48 px-6 bg-gradient-to-b from-transparent to-luxury-dark/30">
          <div className="max-w-screen-2xl mx-auto">
            <div className="glass-card p-12 md:p-32 rounded-[60px] text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.05),transparent)] pointer-events-none" />

              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
                whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: shouldReduceMotion ? 0.5 : 1.5, ease: LUXURY_EASE }}
                className="relative z-10 space-y-12"
              >
                <h2 className="text-4xl md:text-8xl font-serif text-brand-cream leading-tight">
                  Prêt pour une expérience <br className="hidden md:block" />
                  <span className="italic text-brand-caramel">Inoubliable ?</span>
                </h2>

                <p className="text-brand-cream/50 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
                  Qu'il s'agisse d'un cadeau d'exception ou d'un moment de plaisir personnel,
                  nous sommes à votre service pour créer l'inoubliable.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8">
                  <motion.a
                    href="https://wa.me/212600000000"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="luxury-button-primary flex items-center gap-4 px-12"
                  >
                    <Smartphone size={18} />
                    <span>Commander via WhatsApp</span>
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
