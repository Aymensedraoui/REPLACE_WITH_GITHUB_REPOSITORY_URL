import React from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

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
    description: 'Chocolate Noir & Noix de Pécan',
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
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache et boutons de rose']
  }
];

const ProductCard: React.FC<{ product: Product, index: number }> = ({ product, index }) => {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [shouldReduceMotion ? "0deg" : "7deg", shouldReduceMotion ? "0deg" : "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [shouldReduceMotion ? "0deg" : "-7deg", shouldReduceMotion ? "0deg" : "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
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
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: index * 0.2 }}
      className="group"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1000 }}
        className="relative aspect-[4/5] mb-10"
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d"
          }}
          className="w-full h-full glass-card overflow-hidden rounded-[2rem] relative"
        >
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: shouldReduceMotion ? 1 : 1.1 }}
            transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-1000"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-1000" />

          {/* Luxury Frame */}
          <div className="absolute inset-4 border border-brand-caramel/10 group-hover:border-brand-caramel/30 transition-all duration-1000 pointer-events-none rounded-[1.5rem]" />

          <div className="absolute bottom-10 left-10 right-10 flex flex-wrap gap-3" style={{ transform: "translateZ(50px)" }}>
            {product.details.map((detail, i) => (
              <motion.span
                key={detail}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + (i * 0.1) }}
                className="text-[9px] uppercase tracking-[0.2em] bg-white/5 backdrop-blur-md px-4 py-2 text-brand-cream/70 border border-white/5 rounded-full"
              >
                {detail}
              </motion.span>
            ))}
          </div>

          {/* Hover Glow Effect */}
          <div className="absolute -inset-10 bg-brand-caramel/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
        </motion.div>
      </div>

      <div className="flex justify-between items-end mb-8 px-2">
        <div className="space-y-3">
          <motion.h3
            className="text-4xl font-serif text-brand-cream group-hover:text-brand-caramel transition-colors duration-700"
          >
            {product.name}
          </motion.h3>
          <p className="text-brand-caramel italic font-light tracking-widest text-sm uppercase">{product.description}</p>
        </div>
        <span className="text-brand-cream/30 text-xs font-serif uppercase tracking-widest mb-1">
          {product.price}
        </span>
      </div>

      <motion.a
        href="https://wa.me/212600000000"
        className="flex items-center gap-4 text-brand-cream group/link px-2"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-cream/60 group-hover/link:text-brand-caramel transition-colors">Commander via WhatsApp</span>
        <div className="flex-1 h-px bg-brand-caramel/20 group-hover/link:bg-brand-caramel/50 transition-all duration-700" />
        <div className="w-12 h-12 rounded-full border border-brand-caramel/20 flex items-center justify-center group-hover/link:bg-brand-caramel group-hover/link:border-brand-caramel transition-all duration-500">
          <ArrowRight size={18} className="text-brand-caramel group-hover/link:text-luxury-black transition-colors" />
        </div>
      </motion.a>
    </motion.div>
  );
};

const Products: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="products" className="py-40 section-container relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
        <motion.div
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] md:text-xs mb-6 block font-bold">La Collection Signature</span>
          <h2 className="text-5xl md:text-8xl font-serif text-brand-cream italic leading-tight">
            Des Créations <br />
            <span className="not-italic text-brand-caramel">Incontournables</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="max-w-md border-l border-brand-caramel/20 pl-8 py-2"
        >
          <p className="text-brand-cream/50 font-light leading-relaxed text-lg italic">
            "Chaque pièce est une œuvre d'art, confectionnée à la main avec les ingrédients les plus nobles pour une expérience gustative inoubliable."
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Products;
