import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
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
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=800',
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel de Guérande']
  },
  {
    id: 2,
    name: 'Dates Farcies aux Cajou',
    description: 'Boîte de 12 pièces',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=800',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || shouldReduceMotion) return;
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
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: LUXURY_EASE, delay: index * 0.2 }}
      className="group perspective-1000"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: shouldReduceMotion ? 0 : rotateX,
          rotateY: shouldReduceMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[3/4] overflow-hidden glass-card rounded-none mb-10 group"
      >
        <motion.div
          className="w-full h-full"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-1000"
          />
        </motion.div>

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/20 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-1000" />

        {/* Content on Card */}
        <div className="absolute inset-0 p-10 flex flex-col justify-end translate-z-50">
          <motion.div
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            className="flex flex-wrap gap-2 mb-6"
          >
            {product.details.map((detail) => (
              <span key={detail} className="text-[9px] uppercase tracking-widest bg-white/5 backdrop-blur-md px-3 py-1 text-brand-cream/60 border border-white/10">
                {detail}
              </span>
            ))}
          </motion.div>

          <div className="h-px w-0 group-hover:w-full bg-brand-caramel/50 transition-all duration-1000 ease-luxury mb-4" />

          <h3 className="text-3xl md:text-4xl font-serif text-brand-cream mb-2 translate-z-100">{product.name}</h3>
          <p className="text-brand-caramel italic font-light tracking-wide text-sm">{product.description}</p>
        </div>

        {/* Shine Effect */}
        <motion.div
           className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"
           style={{
             opacity: isHovered ? 0.5 : 0,
             translateX: useTransform(mouseXSpring, [-0.5, 0.5], ["-50%", "50%"]),
             translateY: useTransform(mouseYSpring, [-0.5, 0.5], ["-50%", "50%"]),
           }}
        />
      </motion.div>

      <div className="flex justify-between items-center">
        <motion.a
          href={WHATSAPP_LINK}
          className="flex items-center gap-4 text-brand-cream group/link"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-cream/40 group-hover/link:text-brand-caramel transition-colors duration-500">
            Commander
          </span>
          <div className="w-12 h-px bg-brand-caramel/20 group-hover/link:w-20 group-hover/link:bg-brand-caramel transition-all duration-700 ease-luxury" />
          <ArrowRight size={14} className="text-brand-caramel group-hover/link:translate-x-2 transition-transform duration-700 ease-luxury" />
        </motion.a>
        <span className="text-brand-cream/20 text-[10px] uppercase tracking-[0.2em] font-serif italic">
          {product.price}
        </span>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative">
       {/* Background Decoration */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-brand-caramel/10 via-transparent to-brand-caramel/10 hidden lg:block" />

      <div className="max-w-[1400px] mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32 items-end">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
            className="lg:col-span-7"
          >
            <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-6 block font-medium">Les Incontournables</span>
            <h2 className="text-5xl md:text-8xl font-serif text-brand-cream leading-none">
              Nos Créations <br />
              <span className="italic font-light text-brand-caramel">Signatures</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: LUXURY_EASE, delay: 0.3 }}
            className="lg:col-span-5 lg:pl-12"
          >
            <p className="text-brand-cream/40 font-light leading-relaxed text-lg italic">
              "L'art de transformer des ingrédients d'exception en moments d'émotion pure. Chaque pièce est unique, façonnée pour l'éveil des sens."
            </p>
          </motion.div>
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
