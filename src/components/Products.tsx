import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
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
    price: 'Collection Signature',
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=1200',
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel de Guérande']
  },
  {
    id: 2,
    name: 'Dates Farcies aux Cajou',
    description: 'Boîte de 12 pièces Prestige',
    price: 'Collection Héritage',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Update mouse variables for glow effect
    cardRef.current.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    cardRef.current.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: LUXURY_EASE, delay: index * 0.2 }}
      className="group perspective-1000"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transition: shouldReduceMotion ? 'none' : 'transform 0.2s ease-out'
        }}
        className="relative aspect-[3/4] overflow-hidden glass-card rounded-[40px] group-hover:shadow-[0_20px_80px_rgba(198,142,94,0.15)]"
      >
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-700"
          />
        </motion.div>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/20 to-transparent opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(198,142,94,0.1),transparent_50%)] pointer-events-none" />

        {/* Content */}
        <div className="absolute inset-0 p-10 flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap gap-2">
              {product.details.map((detail) => (
                <span key={detail} className="text-[9px] uppercase tracking-widest bg-white/5 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-brand-cream/80">
                  {detail}
                </span>
              ))}
            </div>

            <div>
              <h3 className="text-3xl md:text-4xl font-serif text-brand-cream mb-2">{product.name}</h3>
              <p className="text-brand-caramel italic font-light tracking-wide">{product.description}</p>
            </div>

            <div className="pt-6 flex items-center justify-between border-t border-white/10">
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/40 font-bold">{product.price}</span>
              <motion.a
                href={WHATSAPP_LINK}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full bg-brand-caramel flex items-center justify-center text-luxury-black shadow-lg shadow-brand-caramel/20"
              >
                <MessageCircle size={20} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Animated Corner Icon */}
        <div className="absolute top-8 right-8">
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-cream/30 group-hover:border-brand-caramel group-hover:text-brand-caramel transition-all duration-500">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_100%_50%,rgba(198,142,94,0.05),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-32 gap-12">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
            >
              <span className="inline-flex items-center gap-3 text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-6 font-bold">
                <span className="w-8 h-px bg-brand-caramel" />
                Les Incontournables
              </span>
              <h2 className="text-5xl md:text-7xl font-serif text-brand-cream leading-tight">
                Nos Créations <br />
                <span className="italic text-brand-caramel">Signatures</span>
              </h2>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: LUXURY_EASE, delay: 0.2 }}
            className="max-w-md text-brand-cream/50 text-lg font-light leading-relaxed border-l border-brand-caramel/20 pl-8"
          >
            Chaque pièce est une œuvre d'art, confectionnée à la main avec les ingrédients les plus nobles pour une expérience gustative d'exception.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
