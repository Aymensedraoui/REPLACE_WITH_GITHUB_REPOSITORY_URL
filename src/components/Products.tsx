import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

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
    description: 'Chocolat Noir & Noix de Pécan',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=1200',
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel de Guérande']
  },
  {
    id: 2,
    name: 'Dates Farcies aux Cajou',
    description: 'Boîte de 12 pièces',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache et boutons de rose']
  }
];

const Products: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="products" className="py-48 px-6 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
          >
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-6 block font-bold">Les Incontournables</span>
            <h2 className="text-5xl md:text-8xl font-serif text-brand-cream italic">Nos Créations <br /> <span className="not-italic text-brand-caramel">Signatures</span></h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: LUXURY_EASE, delay: 0.2 }}
            className="max-w-md text-brand-cream/50 font-light leading-relaxed text-lg"
          >
            Chaque pièce est une œuvre d'art, confectionnée à la main avec les ingrédients les plus nobles pour une expérience gustative inoubliable.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 md:gap-32">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.5, ease: LUXURY_EASE, delay: index * 0.2 }}
              className="group"
            >
              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.02, rotateY: index === 0 ? 5 : -5, rotateX: -5 }}
                transition={{ duration: 1, ease: LUXURY_EASE }}
                className="relative aspect-[4/5] overflow-hidden glass-card mb-12 rounded-3xl"
              >
                <motion.div
                  className="w-full h-full"
                  whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
                  transition={{ duration: 2, ease: LUXURY_EASE }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-1000"
                  />
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-90 group-hover:opacity-40 transition-opacity duration-1000" />

                <div className="absolute top-8 right-8">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.2 }}
                    className="w-12 h-12 rounded-full border border-brand-caramel/30 flex items-center justify-center backdrop-blur-md"
                  >
                    <span className="text-brand-caramel font-serif text-lg">0{product.id}</span>
                  </motion.div>
                </div>

                <div className="absolute bottom-12 left-12 right-12">
                  <div className="flex flex-wrap gap-3">
                    {product.details.map((detail, dIndex) => (
                      <motion.span
                        key={detail}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + (dIndex * 0.1) }}
                        className="text-[9px] uppercase tracking-[0.2em] bg-luxury-black/60 backdrop-blur-md px-4 py-2 text-brand-cream/80 border border-white/5 rounded-full"
                      >
                        {detail}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Hover Glow */}
                <div className="absolute -inset-20 bg-brand-caramel/10 blur-[120px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
              </motion.div>

              <div className="space-y-6">
                <div className="flex justify-between items-baseline">
                  <motion.h3
                    className="text-4xl md:text-5xl font-serif text-brand-cream group-hover:text-brand-caramel transition-colors duration-700"
                  >
                    {product.name}
                  </motion.h3>
                  <span className="text-brand-caramel/40 font-serif italic text-lg">{product.price}</span>
                </div>

                <p className="text-brand-cream/60 font-light text-xl italic tracking-wide">{product.description}</p>

                <motion.a
                  href={WHATSAPP_LINK}
                  whileHover={{ x: 15 }}
                  className="flex items-center gap-4 text-brand-cream hover:text-brand-caramel transition-colors group/link pt-8"
                >
                  <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Commander via WhatsApp</span>
                  <div className="w-12 h-px bg-brand-caramel/50 group-hover/link:w-20 transition-all duration-700" />
                  <ArrowRight size={18} className="text-brand-caramel" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
