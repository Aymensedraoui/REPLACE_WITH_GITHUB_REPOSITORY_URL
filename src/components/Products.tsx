import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  details: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: 'Signature Cookie',
    description: 'Chocolate Noir & Noix de Pécan',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=800',
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel de Guérande']
  },
  {
    id: 2,
    name: 'Dates Farcies aux Cajou',
    description: 'Boîte de 12 pièces',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=800',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache et boutons de rose']
  }
];

const Products: React.FC = () => {
  return (
    <section id="products" className="py-32 px-6 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-brand-caramel tracking-widest uppercase text-xs mb-4 block font-medium">Les Incontournables</span>
            <h2 className="text-4xl md:text-6xl font-serif text-brand-cream italic">Nos Créations Signatures</h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="max-w-md text-brand-cream/50 font-light leading-relaxed"
          >
            Chaque pièce est une œuvre d'art, confectionnée à la main avec les ingrédients les plus nobles pour une expérience gustative inoubliable.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden glass-card mb-8">
                <motion.div
                  className="w-full h-full"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-1000"
                  />
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-1000" />

                <div className="absolute inset-0 pointer-events-none border-2 border-brand-caramel/0 group-hover:border-brand-caramel/20 transition-all duration-1000" />

                <div className="absolute bottom-8 left-8 right-8 overflow-hidden">
                  <motion.div
                    initial={{ y: 100 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                    className="flex flex-wrap gap-2"
                  >
                    {product.details.map((detail) => (
                      <span key={detail} className="text-[10px] uppercase tracking-wider bg-white/10 backdrop-blur-md px-3 py-1 text-brand-cream/80 border border-white/5">
                        {detail}
                      </span>
                    ))}
                  </motion.div>
                </div>

                {/* Hover Glow */}
                <div className="absolute -inset-10 bg-brand-caramel/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              </div>

              <div className="flex justify-between items-start mb-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <h3 className="text-3xl font-serif text-brand-cream mb-2 group-hover:text-brand-caramel transition-colors duration-500">{product.name}</h3>
                  <p className="text-brand-caramel italic font-light tracking-wide">{product.description}</p>
                </motion.div>
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-brand-cream/40 text-sm font-serif"
                >
                  {product.price}
                </motion.span>
              </div>

              <motion.a
                href="https://wa.me/212600000000"
                whileHover={{ x: 10 }}
                className="flex items-center gap-3 text-brand-cream hover:text-brand-caramel transition-colors group/link"
              >
                <span className="text-sm uppercase tracking-[0.3em] font-bold">Commander via WhatsApp</span>
                <div className="w-8 h-px bg-brand-caramel/50 group-hover/link:w-12 transition-all duration-500" />
                <ArrowRight size={16} className="text-brand-caramel" />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
