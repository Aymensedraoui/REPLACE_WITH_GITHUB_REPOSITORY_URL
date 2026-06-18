import { motion, type Variants } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';

function App() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream selection:bg-brand-caramel selection:text-luxury-black">
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section */}
        <section id="story" className="py-48 px-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-brand-caramel/50 to-transparent" />

          <div className="max-w-5xl mx-auto text-center relative">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              <motion.span variants={itemVariants} className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-12 block font-bold">Notre Héritage</motion.span>

              <motion.h2 variants={itemVariants} className="text-5xl md:text-8xl font-serif text-brand-cream mb-16 leading-[0.9] tracking-tighter">
                Où la tradition rencontre <br />
                <span className="italic text-brand-caramel">l'excellence</span>
              </motion.h2>

              <div className="grid md:grid-cols-2 gap-16 items-center text-left">
                <motion.p variants={itemVariants} className="text-xl md:text-2xl text-brand-cream/70 font-light leading-relaxed">
                  Né au cœur de Rabat, <span className="text-brand-cream">Zey's Sweetness</span> est le fruit d'une quête obsessionnelle de la perfection.
                  Chaque création est une lettre d'amour à la gastronomie marocaine, réinterprétée avec les codes du luxe international.
                </motion.p>
                <motion.div variants={itemVariants} className="grid grid-cols-2 gap-12">
                  {[
                    { label: 'Artisanal', value: '100%' },
                    { label: 'Ingrédients', value: 'Élite' },
                    { label: 'Origine', value: 'Rabat' },
                    { label: 'Expérience', value: 'Unique' },
                  ].map((stat, i) => (
                    <div key={i} className="group">
                      <div className="text-brand-caramel font-serif text-3xl mb-1 group-hover:scale-110 transition-transform origin-left duration-500">{stat.value}</div>
                      <div className="text-brand-cream/30 text-[9px] uppercase tracking-[0.3em] font-bold">{stat.label}</div>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-48 px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-7xl mx-auto glass-card p-16 md:p-32 rounded-[60px] text-center relative overflow-hidden"
          >
            {/* Background highlights */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-caramel/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-cocoa/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-12 tracking-tight">
                  Prêt pour l'expérience <br />
                  <span className="italic text-brand-caramel">Zey's Sweetness ?</span>
                </h2>
                <p className="text-brand-cream/50 text-lg md:text-xl mb-16 font-light leading-relaxed">
                  Que ce soit pour un présent d'exception ou une dégustation privée, nos créations sont disponibles sur commande personnalisée.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                  <motion.a
                    href="https://wa.me/212600000000"
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(198,142,94,0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    className="luxury-button-primary px-12 py-6 rounded-full w-full sm:w-auto"
                  >
                    Contacter notre Maison
                  </motion.a>
                  <a href="#products" className="text-brand-cream/40 uppercase tracking-[0.4em] text-[10px] font-bold hover:text-brand-caramel transition-colors">
                    Explorer la carte
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
