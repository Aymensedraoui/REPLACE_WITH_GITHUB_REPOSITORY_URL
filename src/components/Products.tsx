import React, { useRef } from 'react';
import { motion, useTransform, useSpring, useMotionValue, useReducedMotion } from 'framer-motion';
import { MessageCircle, ArrowUpRight } from 'lucide-react';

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
    description: 'Boîte de luxe de 12 pièces',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: index * 0.2 }}
      className="group"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-luxury-dark perspective-1000 mb-10"
      >
        <motion.div
          style={{
            rotateX: shouldReduceMotion ? 0 : rotateX,
            rotateY: shouldReduceMotion ? 0 : rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full h-full"
        >
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-1000"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-1000" />

          <div className="absolute inset-0 pointer-events-none border border-white/5 group-hover:border-brand-caramel/30 transition-all duration-1000 rounded-[20px]" />

          <div className="absolute bottom-10 left-10 right-10 overflow-hidden" style={{ transform: "translateZ(50px)" }}>
            <div className="flex flex-wrap gap-3 mb-6">
              {product.details.map((detail) => (
                <span key={detail} className="text-[9px] uppercase tracking-[0.2em] bg-white/5 backdrop-blur-md px-4 py-1.5 text-brand-cream/80 border border-white/5 rounded-full">
                  {detail}
                </span>
              ))}
            </div>
          </div>

          {/* Hover Glow */}
          <div className="absolute -inset-20 bg-brand-caramel/10 blur-[120px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
        </motion.div>

        <motion.div
          className="absolute top-8 right-8 w-12 h-12 rounded-full bg-brand-caramel text-luxury-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0"
          style={{ transform: "translateZ(30px)" }}
        >
          <ArrowUpRight size={24} />
        </motion.div>
      </div>

      <div className="flex justify-between items-start">
        <div className="space-y-3">
          <h3 className="text-3xl md:text-4xl font-serif text-brand-cream group-hover:text-brand-caramel transition-colors duration-500">
            {product.name}
          </h3>
          <p className="text-brand-caramel/80 italic font-light text-lg tracking-wide">
            {product.description}
          </p>
        </div>
        <div className="flex flex-col items-end gap-4">
          <span className="text-brand-cream/40 font-serif text-sm italic tracking-widest uppercase">{product.price}</span>
          <a
            href="https://wa.me/212600000000"
            className="flex items-center gap-2 text-brand-cream/60 hover:text-brand-caramel transition-colors text-[10px] uppercase tracking-[0.3em] font-bold group/link"
          >
            Réserver
            <MessageCircle size={14} className="group-hover/link:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative">
      <div className="luxury-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-32 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold mb-6 block">
              La Collection Signature
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-brand-cream italic leading-tight">
              L'Artisanat <br />
              <span className="not-italic text-brand-caramel">Sans Compromis</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:max-w-md"
          >
            <p className="text-brand-cream/50 font-light text-lg leading-relaxed border-l border-brand-caramel/20 pl-8">
              Chaque pièce est façonnée individuellement à la main, utilisant des ingrédients d'exception pour une expérience sensorielle transcendante.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Background Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-height-4xl bg-brand-caramel/5 blur-[150px] pointer-events-none -z-10" />
      </div>
    </section>
  );
};

export default Products;
