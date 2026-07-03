import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { LUXURY_EASE, WHATSAPP_LINK } from './lib/constants';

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
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(198,142,94,0.05),transparent_50%)]" />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: shouldReduceMotion ? 0.8 : 1.5, ease: LUXURY_EASE }}
              className="relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&q=80&w=800"
                  alt="Artisanal Process"
                  className="w-full h-full object-cover scale-110 motion-safe:hover:scale-100 transition-transform duration-[2s] ease-out"
                />
                <div className="absolute inset-0 bg-brand-cocoa/20 mix-blend-multiply" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 border border-brand-caramel/20 -z-10" />
              <div className="absolute top-10 -left-10 vertical-text text-brand-caramel/20 text-4xl font-serif tracking-[0.5em] uppercase pointer-events-none">
                Handcrafted
              </div>
            </motion.div>

            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: shouldReduceMotion ? 0.8 : 1.2, ease: LUXURY_EASE }}
              >
                <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold mb-6 block flex items-center gap-3">
                  <Sparkles size={14} /> Notre Héritage
                </span>
                <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-8 leading-tight">
                  L'Âme de Rabat <br />
                  <span className="italic text-brand-caramel font-normal">dans chaque bouchée</span>
                </h2>
                <p className="text-xl md:text-2xl text-brand-cream/60 font-light leading-relaxed mb-10 italic">
                  "Une rencontre entre le savoir-faire ancestral et l'élégance contemporaine."
                </p>
                <div className="h-px w-20 bg-brand-caramel/30 mb-10" />
                <p className="text-brand-cream/50 leading-relaxed max-w-lg">
                  Né de la passion pour l'excellence, Zey's Sweetness célèbre l'art de vivre marocain.
                  Chaque création est un hommage à la noblesse des ingrédients et à la précision du geste artisanal,
                  offrant une expérience sensorielle unique à Rabat et Témara.
                </p>
              </motion.div>

              <div className="grid grid-cols-2 gap-12">
                {[
                  { label: 'Artisanat', value: '100% Pur' },
                  { label: 'Ingrédients', value: 'Sourcing Élite' },
                  { label: 'Manufacture', value: 'Rabat & Témara' },
                  { label: 'Expérience', value: 'Sur Mesure' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: shouldReduceMotion ? 0 : 0.4 + (i * 0.1), ease: LUXURY_EASE }}
                    className="space-y-2 border-l border-brand-caramel/20 pl-6"
                  >
                    <div className="text-brand-caramel font-serif text-xl">{stat.value}</div>
                    <div className="text-brand-cream/30 text-[9px] uppercase tracking-widest font-bold">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Luxury CTA Section */}
        <section className="py-40 px-6 relative">
          <div className="max-w-5xl mx-auto glass-card p-16 md:p-32 rounded-sm text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent)] pointer-events-none motion-safe:group-hover:scale-150 transition-transform duration-[3s] ease-out" />

            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: shouldReduceMotion ? 0.8 : 1.5, ease: LUXURY_EASE }}
              className="relative z-10"
            >
              <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-10">
                L'Exception <br className="hidden md:block" />
                <span className="italic text-brand-caramel font-normal">à votre porte</span>
              </h2>
              <p className="text-brand-cream/50 mb-16 max-w-xl mx-auto text-lg font-light leading-relaxed">
                Que ce soit pour un événement prestigieux ou un plaisir personnel,
                confiez-nous vos envies les plus raffinées.
              </p>
              <motion.a
                href={WHATSAPP_LINK}
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                className="luxury-button-primary inline-flex items-center gap-4 px-12 py-6 text-sm"
              >
                <MessageCircle size={20} />
                Entrer en conciergerie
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
