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
        <section id="story" className="py-40 px-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_50%,rgba(198,142,94,0.05),transparent_70%)]" />

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
            >
              <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-bold">Notre Héritage</span>
              <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-12 leading-tight">
                L'Art de <br />
                <span className="italic text-brand-caramel">Transmettre</span>
              </h2>
              <div className="space-y-8">
                <p className="text-xl text-brand-cream/70 font-light leading-relaxed">
                  Né au cœur de Rabat, Zey's Sweetness est bien plus qu'une maison de douceurs.
                  C'est un hommage vibrant à l'artisanat marocain, réinterprété à travers le prisme du luxe contemporain.
                </p>
                <p className="text-lg text-brand-cream/50 font-light leading-relaxed">
                  Chaque création est le fruit d'une recherche obsessionnelle de l'équilibre parfait,
                  mêlant ingrédients nobles et savoir-faire ancestral pour offrir une expérience sensorielle inoubliable.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-12 mt-16">
                {[
                  { label: 'Artisanal', value: '100%' },
                  { label: 'Localisation', value: 'Rabat' },
                ].map((stat, i) => (
                  <div key={i} className="space-y-2 border-l border-brand-caramel/20 pl-6">
                    <div className="text-brand-caramel font-serif text-3xl">{stat.value}</div>
                    <div className="text-brand-cream/30 text-[10px] uppercase tracking-widest font-bold">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: LUXURY_EASE }}
              className="relative aspect-square"
            >
              <div className="absolute inset-0 border border-brand-caramel/20 translate-x-6 translate-y-6" />
              <div className="w-full h-full glass-card overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558961359-1d96281ea6c7?auto=format&fit=crop&q=80&w=1000"
                  alt="Artisanat"
                  className="w-full h-full object-cover opacity-60 grayscale-[50%] hover:grayscale-0 transition-all duration-1000"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-caramel/10 blur-[60px] rounded-full" />
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-40 px-6 relative">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
              className="glass-card p-12 md:p-32 rounded-sm text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent_70%)]" />

              <div className="relative z-10">
                <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-bold">Expérience Exclusive</span>
                <h2 className="text-3xl md:text-7xl font-serif text-brand-cream mb-10 leading-tight">
                  Prêt pour un instant <br />
                  <span className="italic text-brand-caramel">d'Exception ?</span>
                </h2>
                <p className="text-brand-cream/50 mb-16 max-w-2xl mx-auto text-lg md:text-xl font-light">
                  Pour vos événements prestigieux ou un plaisir personnel raffiné,
                  nous confectionnons vos commandes sur mesure avec la plus grande attention.
                </p>
                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                  <motion.a
                    href={WHATSAPP_LINK}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="luxury-button-primary px-12 py-5 shadow-2xl shadow-brand-caramel/20"
                  >
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Commander sur WhatsApp</span>
                  </motion.a>
                </div>
              </div>

              {/* Decorative corners */}
              <div className="absolute top-8 left-8 w-12 h-px bg-brand-caramel/30" />
              <div className="absolute top-8 left-8 w-px h-12 bg-brand-caramel/30" />
              <div className="absolute bottom-8 right-8 w-12 h-px bg-brand-caramel/30" />
              <div className="absolute bottom-8 right-8 w-px h-12 bg-brand-caramel/30" />
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
