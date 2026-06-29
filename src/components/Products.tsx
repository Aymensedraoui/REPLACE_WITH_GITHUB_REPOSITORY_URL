import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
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
    description: 'Boîte de 12 pièces — Cajou',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool', 'Pâte de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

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
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;

    if (!shouldReduceMotion) {
      x.set(xPct);
      y.set(yPct);
    }

    cardRef.current.style.setProperty("--mouse-x", `${(mouseX / width) * 100}%`);
    cardRef.current.style.setProperty("--mouse-y", `${(mouseY / height) * 100}%`);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 20 : 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: LUXURY_EASE, delay: index * 0.2 }}
      className="group relative"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative aspect-[4/5] overflow-hidden rounded-[40px] cursor-none"
        style={{ perspective: "1000px" }}
      >
        <motion.div
          style={shouldReduceMotion ? {} : { rotateX, rotateY }}
          className="w-full h-full relative transition-transform duration-200 ease-out"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-[2s] ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-1000" />

          <div className="absolute inset-0 flex flex-col justify-end p-12 translate-z-20">
            <motion.div className="flex flex-wrap gap-2 mb-6">
              {product.details.map((detail, i) => (
                <span key={i} className="text-[9px] uppercase tracking-widest bg-white/5 backdrop-blur-md px-3 py-1 text-brand-cream/60 border border-white/5 rounded-full">
                  {detail}
                </span>
              ))}
            </motion.div>
            <h3 className="text-4xl md:text-5xl font-serif text-brand-cream mb-2 italic group-hover:text-brand-caramel transition-colors duration-700">
              {product.name}
            </h3>
            <p className="text-brand-caramel text-sm uppercase tracking-[0.2em] font-bold opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
              {product.description}
            </p>
          </div>
        </motion.div>

        {/* Dynamic Glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background: "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(198, 142, 94, 0.15), transparent 80%)"
          }}
        />
      </div>

      <div className="mt-8 flex justify-between items-center px-4">
        <div className="flex flex-col">
          <span className="text-brand-cream/30 text-[10px] uppercase tracking-[0.3em] font-bold mb-1">Disponibilité</span>
          <span className="text-brand-cream font-serif italic">{product.price}</span>
        </div>
        <motion.a
          href={WHATSAPP_LINK}
          whileHover={{ x: 10 }}
          className="flex items-center gap-4 text-brand-cream/80 hover:text-brand-caramel transition-colors group/link"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Commander</span>
          <div className="w-8 h-px bg-brand-caramel/50 group-hover/link:w-12 transition-all duration-500" />
          <MessageCircle size={18} className="text-brand-caramel" />
        </motion.a>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="products" ref={containerRef} className="py-48 px-6 bg-luxury-black relative overflow-hidden">
      {/* Decorative vertical lines */}
      <div className="absolute inset-0 flex justify-between px-6 pointer-events-none opacity-[0.03]">
        <div className="w-px h-full bg-white" />
        <div className="w-px h-full bg-white hidden md:block" />
        <div className="w-px h-full bg-white hidden md:block" />
        <div className="w-px h-full bg-white" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
          >
            <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-6 block font-bold">Les Incontournables</span>
            <h2 className="text-5xl md:text-8xl font-serif text-brand-cream leading-tight">
              Nos Créations <br />
              <span className="italic text-brand-caramel ml-12">Signatures</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: LUXURY_EASE, delay: 0.2 }}
            className="max-w-md"
          >
            <p className="text-brand-cream/50 font-light text-lg leading-relaxed mb-8">
              Chaque pièce est une œuvre d'art, confectionnée à la main avec les ingrédients les plus nobles pour une expérience gustative inoubliable.
            </p>
            <div className="w-24 h-px bg-brand-caramel/30" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>

      {/* Background visual element */}
      <motion.div
        style={shouldReduceMotion ? { y: -50 } : { y }}
        className="absolute -right-20 top-1/4 vertical-text text-[12rem] font-serif text-white/5 pointer-events-none select-none italic"
      >
        Excellence
      </motion.div>
    </section>
  );
};

export default Products;
