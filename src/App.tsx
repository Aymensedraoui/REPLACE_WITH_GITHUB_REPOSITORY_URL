import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import { motion } from 'framer-motion';
import Footer from './components/Footer';
import { WHATSAPP_LINK } from './lib/constants';
import GrainTexture from './components/GrainTexture';

function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <GrainTexture />
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section */}
        <section id="story" className="py-48 px-6 relative">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-32">
            <div className="flex-1 order-2 md:order-1">
              <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-8 block font-bold">Notre Héritage</span>
              <h2 className="text-5xl md:text-8xl font-serif text-brand-cream mb-12 leading-[0.9] italic">
                Où la tradition <br />
                rencontre <span className="text-brand-caramel not-italic">le luxe</span>
              </h2>
              <p className="text-xl md:text-2xl text-brand-cream/60 font-light leading-relaxed mb-16 max-w-xl">
                Né à Rabat, Zey's Sweetness est le fruit d'une passion pour l'excellence et le goût authentique.
                Chaque douceur est un hommage à l'artisanat marocain, réinventé avec une touche de luxe contemporain.
              </p>
              <div className="grid grid-cols-2 gap-12 border-t border-white/5 pt-12">
                {[
                  { label: 'Artisanat', value: '100%' },
                  { label: 'Ingrédients', value: 'Premium' },
                  { label: 'Origine', value: 'Rabat' },
                  { label: 'Expérience', value: 'Unique' },
                ].map((stat, i) => (
                  <div key={i} className="space-y-1">
                    <div className="text-brand-caramel font-serif text-3xl">{stat.value}</div>
                    <div className="text-brand-cream/30 text-[9px] uppercase tracking-[0.2em] font-bold">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full md:w-1/3 aspect-[3/4] glass-card overflow-hidden rounded-[40px] relative order-1 md:order-2 group">
              <img
                src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800"
                alt="Artisanal Process"
                className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-brand-caramel/10 mix-blend-overlay" />
              <div className="absolute top-12 -right-6 vertical-text text-[10px] uppercase tracking-[0.5em] text-brand-caramel/50 font-bold">
                Maison de Douceurs
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-48 px-6 bg-gradient-to-b from-transparent to-luxury-dark/80">
          <div className="max-w-7xl mx-auto glass-card p-12 md:p-32 rounded-[60px] text-center relative overflow-hidden border-white/10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.15),transparent)] pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-10 relative z-10 leading-[1.1]">
                Élevez vos moments <br className="hidden md:block" />
                <span className="italic text-brand-caramel">de dégustation</span>
              </h2>
              <p className="text-brand-cream/50 mb-16 max-w-2xl mx-auto relative z-10 text-lg md:text-xl font-light">
                Que ce soit pour un cadeau d'exception ou pour sublimer vos événements, nous créons des pièces uniques qui marquent les esprits.
              </p>
              <a
                href={WHATSAPP_LINK}
                className="luxury-button-primary inline-flex items-center gap-4 relative z-10 rounded-full px-12 py-6 text-sm hover:shadow-[0_0_40px_rgba(198,142,94,0.4)]"
              >
                Commencer l'expérience WhatsApp
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
