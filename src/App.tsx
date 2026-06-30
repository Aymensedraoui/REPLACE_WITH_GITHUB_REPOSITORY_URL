import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { WHATSAPP_LINK, LUXURY_EASE } from './lib/constants';
import { ArrowRight, Star } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* Story Section */}
        <section id="story" className="py-48 px-6 relative overflow-hidden">
          {/* Background Decor */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-brand-caramel/5 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
              className="space-y-12"
            >
              <div className="flex items-center justify-center gap-4">
                <div className="h-px w-12 bg-brand-caramel/30" />
                <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] font-bold">Notre Héritage</span>
                <div className="h-px w-12 bg-brand-caramel/30" />
              </div>

              <h2 className="text-5xl md:text-8xl font-serif text-brand-cream leading-tight">
                L'Artisanat au service <br />
                <span className="italic font-normal text-brand-caramel">de l'Émotion</span>
              </h2>

              <p className="text-xl md:text-3xl text-brand-cream/60 font-light leading-relaxed max-w-4xl mx-auto italic">
                "Né à Rabat, Zey's Sweetness transcende la simple pâtisserie pour devenir une expérience sensorielle.
                Chaque création est une symphonie de textures et de saveurs, un hommage à la richesse de notre terroir."
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-12">
                {[
                  { label: 'Artisanal', value: '100%', detail: 'Fait main' },
                  { label: 'Ingrédients', value: 'Premium', detail: 'Sélectionnés' },
                  { label: 'Origine', value: 'Rabat', detail: 'Atelier Local' },
                  { label: 'Cadeau', value: 'Prestige', detail: 'Unique' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 1, ease: LUXURY_EASE }}
                    className="space-y-3 p-6 glass-card rounded-2xl"
                  >
                    <div className="text-brand-caramel font-serif text-3xl">{stat.value}</div>
                    <div className="space-y-1">
                      <div className="text-brand-cream/80 text-[10px] uppercase tracking-widest font-bold">{stat.label}</div>
                      <div className="text-brand-cream/30 text-[9px] uppercase tracking-widest">{stat.detail}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* High Conversion CTA Section */}
        <section className="py-48 px-6 bg-gradient-to-b from-transparent to-luxury-dark/50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: LUXURY_EASE }}
              className="glass-card p-12 md:p-32 rounded-[60px] text-center relative overflow-hidden border-white/10"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent_80%)] pointer-events-none" />

              <div className="relative z-10 space-y-12">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="inline-block p-4 rounded-full border border-brand-caramel/20 bg-brand-caramel/5 mb-4"
                >
                  <Star className="text-brand-caramel" size={24} fill="currentColor" />
                </motion.div>

                <h2 className="text-4xl md:text-7xl font-serif text-brand-cream leading-tight">
                  Prêt pour l'expérience <br />
                  <span className="italic text-brand-caramel font-normal">Zey's Sweetness ?</span>
                </h2>

                <p className="text-brand-cream/50 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
                  Que ce soit pour une attention particulière ou un événement de prestige,
                  notre conciergerie est à votre entière disposition.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-6">
                  <motion.a
                    href={WHATSAPP_LINK}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="luxury-button-primary inline-flex items-center gap-4 min-w-[280px] justify-center"
                  >
                    <span>Nous contacter</span>
                    <ArrowRight size={16} />
                  </motion.a>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/30 font-bold">
                    Disponibilité 7j/7 • Rabat
                  </span>
                </div>
              </div>

              {/* Decorative Corner Elements */}
              <div className="absolute top-10 left-10 w-20 h-20 border-t border-l border-white/10 rounded-tl-3xl pointer-events-none" />
              <div className="absolute bottom-10 right-10 w-20 h-20 border-b border-r border-white/10 rounded-br-3xl pointer-events-none" />
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
