import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, MapPin, Sparkles } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { WHATSAPP_LINK, LUXURY_EASE } from './lib/constants';

function App() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />

      <main>
        <Hero />

        <Products />

        {/* Story Section - Editorial Layout */}
        <section id="story" className="py-40 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
              <div className="lg:col-span-5 relative">
                <motion.div
                  initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: LUXURY_EASE }}
                  className="aspect-[3/4] rounded-sm overflow-hidden border border-white/5"
                >
                  <img
                    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800"
                    className="w-full h-full object-cover grayscale brightness-50 hover:grayscale-0 hover:brightness-100 transition-all duration-1000"
                    alt="Artisanal process"
                  />
                </motion.div>
                <div className="absolute -right-12 -bottom-12 w-48 h-48 border border-brand-caramel/20 hidden lg:block" />
                <div className="absolute -right-16 top-1/2 -translate-y-1/2 hidden lg:block">
                  <span className="vertical-text text-[10px] uppercase tracking-[0.6em] text-brand-caramel font-bold">
                    HERITAGE & PASSION
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: LUXURY_EASE }}
                >
                  <span className="text-brand-caramel tracking-[0.3em] uppercase text-xs mb-8 block font-medium">Notre Héritage</span>
                  <h2 className="text-5xl md:text-8xl font-serif text-brand-cream mb-12 leading-[0.9] italic">
                    L'Art de Recevoir <br />
                    <span className="text-brand-caramel not-italic">à la Marocaine</span>
                  </h2>
                  <p className="text-xl md:text-2xl text-brand-cream/70 font-light leading-relaxed mb-16 max-w-2xl">
                    Né à Rabat, Zey's Sweetness est le fruit d'une quête insatiable de perfection.
                    Chaque douceur est un hommage aux saveurs de notre enfance, réinventées pour les palais les plus exigeants de la capitale.
                  </p>

                  <div className="grid grid-cols-2 gap-12 border-t border-white/10 pt-12">
                    {[
                      { label: 'Localisation', value: 'Rabat & Témara', icon: MapPin },
                      { label: 'Artisanat', value: '100% Fait Main', icon: Sparkles },
                    ].map((item, i) => (
                      <div key={i} className="space-y-4">
                        <item.icon className="text-brand-caramel" size={24} />
                        <div>
                          <div className="text-brand-cream font-serif text-xl mb-1">{item.value}</div>
                          <div className="text-brand-cream/40 text-[10px] uppercase tracking-widest">{item.label}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Cinematic CTA */}
        <section className="py-40 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: LUXURY_EASE }}
              className="relative overflow-hidden rounded-sm p-12 md:p-32 text-center"
            >
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=1200"
                  className="w-full h-full object-cover opacity-20 scale-110"
                  alt="Background"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-transparent to-luxury-black" />
              </div>

              <div className="relative z-10">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 1 }}
                  className="text-4xl md:text-7xl font-serif text-brand-cream mb-12 leading-tight"
                >
                  Une Invitation au <br />
                  <span className="italic text-brand-caramel">Voyage Sensoriel</span>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 1 }}
                  className="text-brand-cream/60 mb-16 max-w-xl mx-auto text-lg md:text-xl font-light"
                >
                  Pour vos événements privés ou simplement pour sublimer votre quotidien,
                  notre conciergerie est à votre disposition sur WhatsApp.
                </motion.p>
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  href={WHATSAPP_LINK}
                  className="luxury-button-primary inline-flex items-center gap-4 group px-12"
                >
                  <MessageCircle size={20} className="group-hover:rotate-12 transition-transform" />
                  <span>Démarrer l'expérience</span>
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
