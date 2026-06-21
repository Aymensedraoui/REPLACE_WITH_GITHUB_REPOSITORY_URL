import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ProductCard from './ProductCard';
import { LUXURY_EASE } from '../lib/constants';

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
    name: 'Signature Cookie — chocolate noir & noix de pécan',
    description: 'Notre création iconique, artisanale et gourmande.',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=800',
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel de Guérande']
  },
  {
    id: 2,
    name: 'Dates Farcies aux Cajou — boîte de 12',
    description: 'Une alliance délicate entre la douceur de la datte et le croquant de la noix de cajou.',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=800',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache et boutons de rose']
  }
];

const Products: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-40 bg-gradient-to-b from-brand-caramel/0 via-brand-caramel/30 to-brand-caramel/0" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: LUXURY_EASE }}
          >
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-6 block font-bold">
              Collections Privées
            </span>
            <h2 className="text-4xl md:text-7xl font-serif text-brand-cream mb-10 leading-tight">
              Nos Créations <span className="italic text-brand-caramel">Signatures</span>
            </h2>
            <div className="h-px w-24 bg-brand-caramel/30 mx-auto mb-10" />
            <p className="max-w-xl mx-auto text-brand-cream/50 font-light leading-relaxed text-lg">
              Une symphonie de saveurs et de textures, élaborée avec la plus grande précision
              pour satisfaire les palais les plus exigeants.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32 px-4 md:px-0">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              {...product}
              index={index}
            />
          ))}
        </div>

        {/* Vertical Decoration */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden xl:block">
          <span className="vertical-text text-[10px] uppercase tracking-[0.5em] text-brand-caramel/20 font-bold">
            Édition Limitée
          </span>
        </div>
      </div>
    </section>
  );
};

export default Products;
