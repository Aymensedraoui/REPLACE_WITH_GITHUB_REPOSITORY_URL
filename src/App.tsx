import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';
import GrainTexture from './components/GrainTexture';
import { LUXURY_EASE, WHATSAPP_LINK } from './lib/constants';

function App() {
  const shouldReduceMotion = useReducedMotion();

  const fadeIn = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: LUXURY_EASE }
    }
  };

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />

      <main>
        <Hero />

        <Products />

        {/* Story Section */}
        <section id="story" className="py-40 px-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-brand-caramel/50 to-transparent" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
            >
              <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-8 block font-bold">Notre Héritage</span>
              <h2 className="text-5xl md:text-8xl font-serif text-brand-cream mb-16 leading-tight italic">
                Où la tradition rencontre <br />
                <span className="text-brand-caramel not-italic">l'excellence</span>
              </h2>
              <p className="text-xl md:text-3xl text-brand-cream/70 font-light leading-relaxed mb-24 max-w-4xl mx-auto">
                Né à Rabat, Zey's Sweetness est le fruit d'une passion sans compromis pour l'art de la pâtisserie.
                Chaque création est une symphonie de saveurs, un hommage au luxe authentique.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
                {[
                  { label: 'Artisanat', value: '100%' },
                  { label: 'Ingrédients', value: 'Premium' },
                  { label: 'Fait Main', value: 'Rabat' },
                  { label: 'Expérience', value: 'Unique' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    className="space-y-3"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 + 0.5, duration: 0.8 }}
                  >
                    <div className="text-brand-caramel font-serif text-3xl md:text-4xl">{stat.value}</div>
                    <div className="text-brand-cream/30 text-[9px] uppercase tracking-[0.3em] font-medium">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-caramel/5 rounded-full blur-[100px] -translate-x-1/2" />
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-brand-cocoa/10 rounded-full blur-[120px] translate-x-1/3" />
        </section>

        {/* Cinematic CTA Section */}
        <section className="py-40 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
              className="glass-card p-12 md:p-32 rounded-[60px] text-center relative overflow-hidden group"
            >
              {/* Background gradient effect */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

              <div className="relative z-10">
                <motion.h2
                  className="text-4xl md:text-7xl font-serif text-brand-cream mb-10 leading-tight"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Prêt pour une expérience <br className="hidden md:block" />
                  <span className="italic text-brand-caramel font-normal">exceptionnelle ?</span>
                </motion.h2>
                <motion.p
                  className="text-brand-cream/60 mb-16 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Que ce soit pour un cadeau prestigieux ou pour un moment de plaisir personnel,
                  nous sommes à votre écoute pour sublimer vos instants les plus précieux.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <a
                    href={WHATSAPP_LINK}
                    className="luxury-button-primary inline-flex items-center gap-4 text-sm"
                  >
                    Contacter notre Conciergerie
                  </a>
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
