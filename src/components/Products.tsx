import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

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
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard: React.FC<{ product: Product, index: number }> = ({ product, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    setRotateX((y - centerY) / 20);
    setRotateY((centerX - x) / 20);
    setMousePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.5, ease: LUXURY_EASE, delay: shouldReduceMotion ? 0 : index * 0.2 }}
      className="group relative"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={shouldReduceMotion ? {} : {
          transformStyle: 'preserve-3d',
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: 'transform 0.1s ease-out'
        }}
        className={`relative aspect-[4/5] overflow-hidden rounded-sm glass-card ${shouldReduceMotion ? '' : 'cursor-none'}`}
      >
        <motion.div
          className="absolute inset-0 z-0"
          whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-1000 grayscale-[30%] group-hover:grayscale-0"
          />
        </motion.div>

        {/* Interactive Glow Orb */}
        <div
          className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(198, 142, 94, 0.15), transparent 40%)`
          }}
        />

        {/* Overlay Gradients */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-1000" />

        {/* Content */}
        <div className="absolute inset-0 z-30 p-12 flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="mb-6"
          >
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold mb-4 block">
              Collection Signature
            </span>
            <h3 className="text-4xl md:text-5xl font-serif text-brand-cream mb-4 group-hover:text-brand-caramel transition-colors duration-700 leading-tight">
              {product.name}
            </h3>
            <p className="text-brand-cream/60 italic font-light text-lg mb-8">
              {product.description}
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-3 mb-10">
            {product.details.map((detail, idx) => (
              <span
                key={idx}
                className="text-[9px] uppercase tracking-[0.2em] border border-white/10 bg-white/5 backdrop-blur-md px-4 py-2 text-brand-cream/40"
              >
                {detail}
              </span>
            ))}
          </div>

          <motion.a
            href={WHATSAPP_LINK}
            whileHover={{ x: 10 }}
            className="flex items-center gap-4 text-brand-cream group/link"
          >
            <div className="w-12 h-12 rounded-full border border-brand-caramel/30 flex items-center justify-center group-hover/link:bg-brand-caramel transition-all duration-500">
              <MessageCircle size={20} className="text-brand-caramel group-hover/link:text-luxury-black transition-colors" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Commander — {product.price}</span>
            <ArrowRight size={16} className="text-brand-caramel opacity-0 group-hover/link:opacity-100 transition-all -translate-x-4 group-hover/link:translate-x-0" />
          </motion.a>
        </div>

        {/* Decorative corner */}
        <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-brand-caramel/20 pointer-events-none group-hover:border-brand-caramel/50 transition-colors duration-1000" />
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="products" ref={containerRef} className="py-40 px-6 bg-luxury-black relative">
      <motion.div style={{ opacity }} className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32 items-end">
          <div className="lg:col-span-7">
            <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] font-bold mb-8 block">
              Nos Incontournables
            </span>
            <h2 className="text-5xl md:text-8xl font-serif text-brand-cream leading-[0.9] italic">
              Créations <br />
              <span className="not-italic text-brand-caramel">D'Exception</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-brand-cream/50 font-light leading-relaxed text-lg border-l border-brand-caramel/30 pl-8">
              Chaque pièce est une œuvre d'art éphémère, confectionnée avec une précision chirurgicale et les ingrédients les plus nobles du royaume.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </motion.div>

      {/* Decorative vertical line */}
      <div className="absolute top-0 right-[10%] w-px h-full bg-gradient-to-b from-transparent via-brand-caramel/10 to-transparent" />
    </section>
  );
};

export default Products;
