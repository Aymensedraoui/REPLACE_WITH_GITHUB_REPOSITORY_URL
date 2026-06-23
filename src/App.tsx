import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { WHATSAPP_LINK, LUXURY_EASE } from './lib/constants';

function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section */}
        <section id="story" className="py-48 px-6 relative overflow-hidden">
          {/* Subtle decorative elements */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-caramel/5 to-transparent pointer-events-none" />

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: LUXURY_EASE }}
                className="lg:col-span-7 relative"
              >
                <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-10 block font-medium">Notre Héritage</span>
                <h2 className="text-5xl md:text-8xl font-serif text-brand-cream mb-12 leading-[1.1]">
                  L'Art de Recevoir <br />
                  <span className="italic text-brand-caramel font-light">à la Marocaine</span>
                </h2>
                <div className="space-y-8">
                  <p className="text-xl md:text-2xl text-brand-cream/60 font-light leading-relaxed">
                    Né de la passion pour l'excellence à <span className="text-brand-cream">Rabat</span> et <span className="text-brand-cream">Témara</span>, Zey's Sweetness réinvente les douceurs artisanales avec une vision résolument moderne.
                  </p>
                  <p className="text-lg text-brand-cream/40 font-light leading-relaxed max-w-xl">
                    Chaque ingrédient est sélectionné pour sa pureté, chaque geste est guidé par la précision, et chaque boîte est une promesse d'élégance. Nous croyons que le luxe réside dans les détails les plus infimes.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: LUXURY_EASE }}
                className="lg:col-span-5 relative aspect-[4/5]"
              >
                <div className="absolute inset-0 border border-brand-caramel/20 translate-x-6 translate-y-6 -z-10" />
                <img
                  src="https://images.unsplash.com/photo-1579372781848-61dce3e77876?auto=format&fit=crop&q=80&w=800"
                  alt="Artisanal Process"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-luxury-dark border border-white/5 p-8 flex flex-col justify-center items-center text-center hidden md:flex">
                   <span className="text-brand-caramel font-serif text-3xl mb-1">100%</span>
                   <span className="text-[8px] uppercase tracking-widest text-brand-cream/40">Artisanal</span>
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-32 pt-24 border-t border-white/5">
              {[
                { label: 'Origine', value: 'Rabat & Témara' },
                { label: 'Ingrédients', value: 'Sélection Élite' },
                { label: 'Confection', value: 'Entièrement Fait Main' },
                { label: 'Expérience', value: 'Sur Mesure' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.8 }}
                  className="space-y-3"
                >
                  <div className="text-brand-caramel font-serif text-xl md:text-2xl">{stat.value}</div>
                  <div className="text-brand-cream/30 text-[9px] uppercase tracking-[0.3em] font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-48 px-6 bg-gradient-to-b from-transparent to-luxury-dark/30">
          <div className="max-w-5xl mx-auto text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
            >
              <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-10 leading-tight">
                Écrivons ensemble votre <br />
                <span className="italic text-brand-caramel font-light">Prochain Moment de Douceur</span>
              </h2>
              <p className="text-brand-cream/50 mb-16 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                Qu'il s'agisse d'un événement privé à Rabat ou d'une attention particulière, nous donnons vie à vos envies les plus gourmandes.
              </p>
              <motion.a
                href={WHATSAPP_LINK}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="luxury-button-primary inline-flex items-center gap-4 text-[11px]"
              >
                Initier la Conversation
              </motion.a>

              <div className="mt-24 flex items-center justify-center gap-4">
                <div className="h-px w-12 bg-brand-caramel/20" />
                <span className="text-[10px] uppercase tracking-[0.5em] text-brand-cream/20">Maison de douceurs</span>
                <div className="h-px w-12 bg-brand-caramel/20" />
              </div>
            </motion.div>

            {/* Decorative background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-caramel/5 blur-[120px] rounded-full -z-10" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
