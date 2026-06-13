import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-brand-cream overflow-x-hidden selection:bg-brand-caramel selection:text-luxury-black">
      <Navbar />
      <main>
        <Hero />
        <Products />

        {/* About Section */}
        <section id="story" className="py-32 px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-brand-caramel tracking-[0.3em] uppercase text-xs mb-8 block font-medium">Notre Héritage</span>
            <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-12 leading-tight italic">
              Où la tradition rencontre <br />
              <span className="text-brand-caramel not-italic">la modernité</span>
            </h2>
            <p className="text-xl md:text-2xl text-brand-cream/70 font-light leading-relaxed mb-16">
              Né à Rabat, Zey's Sweetness est le fruit d'une passion pour l'excellence et le goût authentique.
              Chaque douceur est un hommage à l'artisanat marocain, réinventé avec une touche de luxe contemporain.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Artisanal', value: '100%' },
                { label: 'Ingrédients Premium', value: 'Élite' },
                { label: 'Fait Main', value: 'Rabat' },
                { label: 'Cadeau Idéal', value: 'Unique' },
              ].map((stat, i) => (
                <div key={i} className="space-y-2">
                  <div className="text-brand-caramel font-serif text-2xl">{stat.value}</div>
                  <div className="text-brand-cream/40 text-[10px] uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6 bg-gradient-to-b from-transparent to-luxury-dark/50">
          <div className="max-w-7xl mx-auto glass-card p-12 md:p-24 rounded-[40px] text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(198,142,94,0.1),transparent)] pointer-events-none" />
            <h2 className="text-3xl md:text-6xl font-serif text-brand-cream mb-8 relative z-10">
              Prêt pour une expérience <br className="hidden md:block" />
              <span className="italic text-brand-caramel">exceptionnelle ?</span>
            </h2>
            <p className="text-brand-cream/60 mb-12 max-w-xl mx-auto relative z-10">
              Que ce soit pour un cadeau spécial ou pour votre propre plaisir, nous sommes à votre écoute pour créer des moments de douceur inoubliables.
            </p>
            <a
              href="https://wa.me/212600000000"
              className="luxury-button-primary inline-flex items-center gap-3 relative z-10"
            >
              Contactez-nous sur WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
