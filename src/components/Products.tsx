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
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=800',
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel']
  },
  {
    id: 2,
    name: 'Dates Farcies aux Cajou',
    description: 'Boîte de 12 pièces',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=800',
    details: ['Dattes Medjool premium', 'Pâte de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: LUXURY_EASE, delay: index * 0.2 }}
      className="group relative"
    >
      <div className="relative aspect-[4/5] overflow-hidden glass-card mb-8">
        {/* Hover Tilt Effect */}
        <motion.div
          className="w-full h-full"
          whileHover={shouldReduceMotion ? {} : {
            scale: 1.05,
            rotateY: 5,
            rotateX: -2,
          }}
          transition={{ duration: 1.2, ease: LUXURY_EASE }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-1000"
          />
        </motion.div>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-1000" />

        {/* Content Overlay */}
        <div className="absolute inset-0 p-8 flex flex-col justify-end">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.2, duration: 0.8 }}
              className="flex flex-wrap gap-2"
            >
              {product.details.map((detail) => (
                <span key={detail} className="text-[8px] uppercase tracking-[0.2em] bg-white/5 backdrop-blur-md px-3 py-1 text-brand-cream/60 border border-white/5">
                  {detail}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Soft Glow */}
        <div className="absolute inset-0 bg-brand-caramel/5 opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-1000" />
      </div>

      {/* Product Info */}
      <div className="flex justify-between items-end">
        <div>
          <span className="text-brand-caramel text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Collection Signature</span>
          <h3 className="text-3xl md:text-4xl font-serif text-brand-cream mb-2 group-hover:text-brand-caramel transition-colors duration-500">
            {product.name}
          </h3>
          <p className="text-brand-cream/40 font-light italic text-sm">{product.description}</p>
        </div>
        <div className="text-right">
          <p className="text-brand-cream/30 text-[10px] uppercase tracking-widest mb-4">{product.price}</p>
          <motion.a
            href={WHATSAPP_LINK}
            whileHover={{ x: 5 }}
            className="inline-flex items-center gap-2 text-brand-caramel group/link"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Commander</span>
            <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-32 px-6 bg-luxury-black relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32 items-end">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: LUXURY_EASE }}
            >
              <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-6 block font-bold">Sélection Exclusive</span>
              <h2 className="text-5xl md:text-7xl font-serif text-brand-cream leading-tight">
                L'Équilibre Parfait <br />
                <span className="italic text-brand-caramel font-normal">du Goût</span>
              </h2>
            </motion.div>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: LUXURY_EASE, delay: 0.2 }}
              className="text-brand-cream/50 font-light leading-relaxed text-lg lg:border-l lg:border-white/10 lg:pl-12"
            >
              Chaque création est un voyage sensoriel unique. Nous utilisons exclusivement des ingrédients d'exception pour sublimer vos moments de partage.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
