import { motion } from 'framer-motion';
import { MessageCircle, Star, Award, MapPin, Heart } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';

function App() {
  const stats = [
    { label: 'Artisanat', value: '100%', icon: Heart },
    { label: 'Ingrédients', value: 'Élite', icon: Star },
    { label: 'Localisation', value: 'Rabat', icon: MapPin },
    { label: 'Qualité', value: 'Signée', icon: Award },
  ];

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section */}
        <section id="story" className="py-32 md:py-48 px-6 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(198,142,94,0.05),transparent_70%)] pointer-events-none" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-bold">Notre Héritage</span>
              <h2 className="text-5xl md:text-8xl font-serif text-brand-cream mb-12 leading-[1.1] tracking-tight">
                L'âme du Maroc <br />
                <span className="italic text-brand-caramel">réinventée.</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-xl md:text-3xl text-brand-cream/70 font-light leading-relaxed mb-20 max-w-4xl mx-auto"
            >
              Né à Rabat, Zey's Sweetness est le fruit d'une passion pour l'excellence. Chaque pièce est un hommage à l'artisanat local, alliant traditions ancestrales et luxe contemporain pour une expérience gustative sans égale.
            </motion.p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.1 }}
                  className="group"
                >
                  <div className="mb-4 flex justify-center">
                    <stat.icon className="text-brand-caramel/40 group-hover:text-brand-caramel transition-colors duration-500" size={24} />
                  </div>
                  <div className="text-brand-caramel font-serif text-3xl mb-2">{stat.value}</div>
                  <div className="text-brand-cream/30 text-[10px] uppercase tracking-[0.3em] font-bold">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-12 md:p-32 rounded-[60px] text-center relative overflow-hidden group"
            >
              {/* Background Decoration */}
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent)] pointer-events-none transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-caramel/10 rounded-full blur-[100px] pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-cocoa/20 rounded-full blur-[100px] pointer-events-none" />

              <div className="relative z-10 max-w-3xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-10 leading-tight tracking-tight">
                    Offrez-vous une <br />
                    <span className="italic text-brand-caramel">exception.</span>
                  </h2>
                  <p className="text-brand-cream/60 text-lg md:text-xl mb-16 font-light leading-relaxed">
                    Que ce soit pour un événement mémorable ou un plaisir personnel, nous créons des moments de douceur sur mesure pour vos palais les plus exigeants à Rabat et Témara.
                  </p>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <a
                      href="https://wa.me/212600000000"
                      className="luxury-button-primary inline-flex items-center gap-4 px-12 py-6 rounded-full"
                    >
                      <MessageCircle size={20} />
                      <span className="text-sm font-bold tracking-[0.2em]">Démarrer la conversation</span>
                    </a>
                  </motion.div>
                </motion.div>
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
