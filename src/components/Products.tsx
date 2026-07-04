import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShoppingBag } from 'lucide-react';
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
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel']
  },
  {
    id: 2,
    name: 'Dates Farcies',
    description: 'Boîte Prestige — 12 pièces',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool', 'Pâte de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    setRotate({ x: rotateX, y: rotateY });

    // Update CSS variables for glow effect
    cardRef.current?.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current?.style.setProperty('--mouse-y', `${y}px`);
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
      className="group"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: 'spring', stiffness: 100, damping: 30 }}
        className="relative aspect-[4/5] overflow-hidden glass-card mb-10"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.div
          className="w-full h-full relative"
          style={{ transform: 'translateZ(20px)' }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-1000 grayscale-[30%] group-hover:grayscale-0 scale-[1.05] group-hover:scale-110"
          />
          {/* Subtle Glow Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),rgba(198,142,94,0.15),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </motion.div>

        {/* Content Overlay */}
        <div className="absolute inset-0 p-10 flex flex-col justify-end bg-gradient-to-t from-luxury-black via-transparent to-transparent">
          <div style={{ transform: 'translateZ(40px)' }}>
            <motion.div className="flex flex-wrap gap-2 mb-6">
              {product.details.map((detail) => (
                <span key={detail} className="text-[9px] uppercase tracking-[0.2em] bg-white/5 backdrop-blur-md px-3 py-1.5 text-brand-cream/60 border border-white/5 rounded-full">
                  {detail}
                </span>
              ))}
            </motion.div>
            <h3 className="text-4xl font-serif text-brand-cream mb-2">{product.name}</h3>
            <p className="text-brand-caramel/80 italic font-light tracking-wide text-lg">{product.description}</p>
          </div>
        </div>

        {/* Hover Action */}
        <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0" style={{ transform: 'translateZ(50px)' }}>
          <div className="w-12 h-12 rounded-full bg-brand-caramel flex items-center justify-center text-luxury-black">
            <ShoppingBag size={20} />
          </div>
        </div>
      </motion.div>

      <div className="flex justify-between items-end px-2">
        <div className="space-y-4">
          <motion.a
            href={WHATSAPP_LINK}
            className="inline-flex items-center gap-4 text-brand-cream group/link"
          >
            <span className="text-[11px] uppercase tracking-[0.4em] font-bold group-hover:text-brand-caramel transition-colors">Commander</span>
            <div className="w-10 h-px bg-brand-caramel/30 group-hover/link:w-16 group-hover/link:bg-brand-caramel transition-all duration-700" />
            <ArrowRight size={14} className="text-brand-caramel group-hover/link:translate-x-2 transition-transform duration-500" />
          </motion.a>
        </div>
        <span className="text-brand-cream/30 text-xs font-serif italic mb-1">{product.price}</span>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="products" ref={containerRef} className="py-32 px-6 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
          >
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-6 block font-bold">Collections Signatures</span>
            <h2 className="text-5xl md:text-8xl font-serif text-brand-cream leading-[1.1]">
              L'Art du <br />
              <span className="italic text-brand-caramel">Fait Main</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: LUXURY_EASE, delay: 0.2 }}
            className="max-w-md text-brand-cream/40 font-light leading-relaxed text-lg italic"
          >
            "La perfection réside dans les détails. Chaque création est une promesse d'excellence et d'évasion gustative."
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>

      {/* Decorative Parallax Text */}
      <motion.div
        style={{ y }}
        className="absolute top-1/2 left-0 w-full whitespace-nowrap opacity-[0.02] pointer-events-none select-none z-0"
      >
        <span className="text-[20vw] font-serif uppercase leading-none">Artisanat Marocain Excellence Tradition</span>
      </motion.div>
    </section>
  );
};

export default Products;
