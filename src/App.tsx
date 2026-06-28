import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { LUXURY_EASE, WHATSAPP_LINK } from './lib/constants';

function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream selection:bg-brand-caramel selection:text-luxury-black overflow-x-hidden">
      <GrainTexture />
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section */}
        <section id="story" className="py-48 px-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-caramel/20 to-transparent" />

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: LUXURY_EASE }}
                className="lg:col-span-7"
              >
                <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-bold">Notre Héritage</span>
                <h2 className="text-5xl md:text-8xl font-serif text-brand-cream mb-12 leading-[0.9] tracking-tighter">
                  Où la tradition <br />
                  <span className="italic text-brand-caramel">rencontre l'exception</span>
                </h2>
                <p className="text-xl md:text-2xl text-brand-cream/60 font-light leading-relaxed mb-16 max-w-2xl">
                  Né au cœur de Rabat, Zey's Sweetness est le fruit d'une quête insatiable de perfection.
                  Chaque création est un hommage vibrant à l'artisanat marocain, réinventé avec une exigence de luxe contemporain.
                </p>

                <div className="grid grid-cols-2 gap-12">
                  {[
                    { label: 'Artisanat', value: '100% Fait Main' },
                    { label: 'Sourcing', value: 'Ingrédients Élite' },
                    { label: 'Origine', value: 'Rabat & Témara' },
                    { label: 'Expérience', value: 'Coffrets Cadeaux' },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.5 + i * 0.1, ease: LUXURY_EASE }}
                      className="space-y-3"
                    >
                      <div className="text-brand-caramel font-serif text-2xl tracking-tight">{stat.value}</div>
                      <div className="text-brand-cream/30 text-[9px] uppercase tracking-[0.3em] font-bold">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: LUXURY_EASE }}
                className="lg:col-span-5 relative"
              >
                <div className="aspect-[3/4] rounded-sm overflow-hidden glass-card">
                  <img
                    src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=1000"
                    alt="Artisanat"
                    className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
                  />
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-caramel/10 blur-[80px] -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-48 px-6 bg-gradient-to-b from-transparent to-luxury-dark/30">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: LUXURY_EASE }}
            className="max-w-7xl mx-auto glass-card p-16 md:p-32 rounded-sm text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.08),transparent)] pointer-events-none" />
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-bold relative z-10">L'Expérience Zey's</span>
            <h2 className="text-4xl md:text-8xl font-serif text-brand-cream mb-12 relative z-10 leading-[0.9] tracking-tighter">
              Une douceur pour chaque <br className="hidden md:block" />
              <span className="italic text-brand-caramel">moment d'exception</span>
            </h2>
            <p className="text-brand-cream/40 mb-16 max-w-xl mx-auto relative z-10 text-lg font-light italic leading-relaxed">
              Que ce soit pour un événement privé ou pour le plaisir d'offrir, notre conciergerie est à votre disposition pour créer l'inoubliable.
            </p>
            <motion.a
              href={WHATSAPP_LINK}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="luxury-button-primary inline-flex items-center gap-4 relative z-10 min-w-[280px]"
            >
              Contacter notre Conciergerie
            </motion.a>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
