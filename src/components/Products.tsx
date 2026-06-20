import React, { useRef } from 'react';
import { motion, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { Smartphone, ArrowUpRight } from 'lucide-react';
import { LUXURY_EASE } from '../lib/constants';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  details: string[];
  category: string;
}

const products: Product[] = [
  {
    id: 1,
    category: 'Signature',
    name: 'Signature Cookie',
    description: 'Chocolate Noir & Noix de Pécan',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=1200',
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel de Guérande']
  },
  {
    id: 2,
    category: 'Héritage',
    name: 'Dates Farcies',
    description: 'Boîte de 12 pièces aux Cajou',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useSpring(0, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(0, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 100 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: shouldReduceMotion ? 0.5 : 1.5, ease: LUXURY_EASE, delay: index * 0.2 }}
      className="group relative"
    >
      <div
        ref={cardRef}
        onMouseMove={shouldReduceMotion ? undefined : handleMouseMove}
        onMouseLeave={shouldReduceMotion ? undefined : handleMouseLeave}
        className="relative aspect-[3/4] overflow-hidden glass-card rounded-[40px] perspective-1000"
      >
        <motion.div
          style={shouldReduceMotion ? {} : { rotateX, rotateY, scale: 1.05 }}
          className="w-full h-full relative transition-transform duration-200 ease-out"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-all duration-1000 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/20 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-1000" />

          {/* Content Overlay */}
          <div className="absolute inset-0 p-12 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand-caramel font-bold border border-brand-caramel/30 px-4 py-2 rounded-full backdrop-blur-md">
                {product.category}
              </span>
              <span className="text-brand-cream/40 font-serif italic">{product.price}</span>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <h3 className="text-4xl md:text-5xl font-serif text-brand-cream mb-2 group-hover:text-brand-caramel transition-colors duration-700 leading-tight">
                  {product.name}
                </h3>
                <p className="text-brand-cream/60 font-light italic text-lg">{product.description}</p>
              </motion.div>

              <div className="flex flex-wrap gap-2 pt-4">
                {product.details.map((detail, i) => (
                  <span
                    key={i}
                    className="text-[9px] uppercase tracking-widest bg-white/5 border border-white/10 px-3 py-1 text-brand-cream/40"
                  >
                    {detail}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Hover Action */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-700 z-20"
        >
          <a
            href="https://wa.me/212600000000"
            className="w-32 h-32 rounded-full bg-brand-caramel flex flex-col items-center justify-center text-luxury-black scale-0 group-hover:scale-100 transition-transform duration-700 ease-[0.16,1,0.3,1] shadow-2xl"
          >
            <Smartphone size={24} className="mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Réserver</span>
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-end mb-32">
          <div className="lg:col-span-8">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -50 }}
              whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: shouldReduceMotion ? 0.5 : 1.5, ease: LUXURY_EASE }}
            >
              <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-8 block font-bold">
                Les Incontournables
              </span>
              <h2 className="text-5xl md:text-8xl font-serif text-brand-cream leading-tight">
                Nos Créations <br />
                <span className="italic text-brand-caramel">Signatures</span>
              </h2>
            </motion.div>
          </div>
          <div className="lg:col-span-4">
            <motion.p
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
              whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: shouldReduceMotion ? 0.5 : 1.5, ease: LUXURY_EASE, delay: 0.3 }}
              className="text-brand-cream/50 text-lg font-light leading-relaxed border-l border-brand-caramel/20 pl-8"
            >
              Chaque pièce est une œuvre d'art éphémère, confectionnée avec les ingrédients les plus nobles du Maroc et du monde.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-32 flex justify-center"
        >
          <a
            href="https://wa.me/212600000000"
            className="group flex items-center gap-4 text-brand-caramel text-xs uppercase tracking-[0.4em] font-bold"
          >
            <span>Voir toute la collection</span>
            <div className="w-12 h-px bg-brand-caramel/30 group-hover:w-24 transition-all duration-700" />
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>

      {/* Decorative Text */}
      <div className="absolute top-1/2 -right-12 -translate-y-1/2 vertical-text pointer-events-none hidden xl:block">
        <span className="text-[120px] font-serif text-white/[0.02] select-none tracking-tighter">
          EXCELLENCE
        </span>
      </div>
    </section>
  );
};

export default Products;
