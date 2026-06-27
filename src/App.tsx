import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { motion } from 'framer-motion';
import { WHATSAPP_LINK, LUXURY_EASE } from './lib/constants';

function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />

      <main>
        <Hero />
        <Products />

        {/* Editorial Story Section */}
        <section id="story" className="py-40 px-6 relative overflow-hidden">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">

            {/* Left: Decorative Elements */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] glass-card p-4 overflow-hidden">
                <motion.img
                  initial={{ scale: 1.2, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 0.8 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: LUXURY_EASE }}
                  src="https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200"
                  alt="Artisanal Process"
                  className="w-full h-full object-cover grayscale"
                />
              </div>
              {/* Floating Stat */}
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1, ease: LUXURY_EASE }}
                className="absolute -bottom-10 -right-10 bg-brand-caramel p-10 hidden xl:block"
              >
                <p className="text-luxury-black font-serif text-5xl mb-2 italic">100%</p>
                <p className="text-luxury-black/60 text-[10px] uppercase tracking-widest font-bold">Artisanal</p>
              </motion.div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-7 space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: LUXURY_EASE }}
              >
                <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-bold">Notre Héritage</span>
                <h2 className="text-5xl md:text-7xl font-serif text-brand-cream mb-12 leading-tight">
                  Où la tradition rencontre <br />
                  <span className="text-brand-caramel italic font-normal">le raffinement</span>
                </h2>
                <p className="text-xl md:text-2xl text-brand-cream/60 font-light leading-relaxed mb-16 max-w-2xl">
                  Né à Rabat, Zey's Sweetness est le fruit d'une passion pour l'excellence.
                  Chaque douceur est un hommage à l'artisanat marocain, réinventé avec une vision contemporaine du luxe.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 pt-12 border-t border-white/5">
                  {[
                    { label: 'Ingrédients', value: 'Premium' },
                    { label: 'Fait Main', value: 'Rabat' },
                    { label: 'Expérience', value: 'Unique' },
                  ].map((stat, i) => (
                    <div key={i} className="space-y-3">
                      <div className="text-brand-caramel font-serif text-2xl italic">{stat.value}</div>
                      <div className="text-brand-cream/30 text-[9px] uppercase tracking-[0.2em] font-bold">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Luxury CTA Section */}
        <section className="py-40 px-6 bg-gradient-to-b from-transparent to-luxury-dark/30">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
              className="glass-card p-16 md:p-32 rounded-none text-center relative overflow-hidden group"
            >
              {/* Background Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.08),transparent_70%)] group-hover:scale-110 transition-transform duration-1000" />

              <div className="relative z-10 space-y-10">
                <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] font-bold">L'Art de Recevoir</span>
                <h2 className="text-4xl md:text-7xl font-serif text-brand-cream leading-tight">
                  Prêt pour une expérience <br className="hidden md:block" />
                  <span className="italic text-brand-caramel font-normal">exceptionnelle ?</span>
                </h2>
                <p className="text-brand-cream/50 mb-16 max-w-xl mx-auto text-lg font-light">
                  Que ce soit pour un moment personnel ou une attention particulière, nous façonnons vos désirs en douceurs inoubliables.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
                  <motion.a
                    href={WHATSAPP_LINK}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="luxury-button-primary px-12"
                  >
                    Contacter la Conciergerie
                  </motion.a>
                </div>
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
