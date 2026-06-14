import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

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

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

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
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.2 }}
      className="group relative"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          perspective: 1000,
        }}
        className="relative"
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative aspect-[4/5] overflow-hidden glass-card rounded-sm"
        >
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-1000"
            />
          </motion.div>

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-90 group-hover:opacity-40 transition-opacity duration-1000" />
          <div className="absolute inset-0 pointer-events-none border border-white/5 group-hover:border-brand-caramel/30 transition-colors duration-1000" />

          <div className="absolute top-6 left-6 flex gap-2">
            <Star size={14} className="text-brand-caramel fill-brand-caramel" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/80">Signature Selection</span>
          </div>

          <div className="absolute bottom-10 left-10 right-10" style={{ transform: "translateZ(50px)" }}>
            <div className="flex flex-wrap gap-2 mb-6">
              {product.details.map((detail) => (
                <span key={detail} className="text-[8px] uppercase tracking-widest bg-luxury-black/40 backdrop-blur-md px-3 py-1.5 text-brand-cream border border-white/10 rounded-full">
                  {detail}
                </span>
              ))}
            </div>
            <h3 className="text-4xl md:text-5xl font-serif text-brand-cream mb-2 leading-none">{product.name}</h3>
            <p className="text-brand-caramel italic font-light tracking-wide text-lg">{product.description}</p>
          </div>

          {/* Hover Glow Effect */}
          <div className="absolute -inset-20 bg-brand-caramel/10 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
        </motion.div>
      </div>

      <div className="mt-10 flex justify-between items-center">
        <motion.a
          href="https://wa.me/212600000000"
          className="flex items-center gap-4 group/link"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-cream/60 group-hover/link:text-brand-caramel transition-colors">Commander</span>
          <div className="w-12 h-px bg-brand-caramel/30 group-hover/link:w-20 group-hover/link:bg-brand-caramel transition-all duration-700" />
          <ArrowRight size={16} className="text-brand-caramel group-hover/link:translate-x-2 transition-transform duration-500" />
        </motion.a>
        <span className="text-brand-cream/30 text-xs font-serif italic">{product.price}</span>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="products" ref={containerRef} className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-caramel/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          style={{ opacity }}
          className="flex flex-col items-center text-center mb-32"
        >
          <span className="section-title">Collections d'Exception</span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-cream italic leading-tight">
            Le Goût de <span className="not-italic text-brand-caramel">l'Excellence</span>
          </h2>
          <div className="w-20 h-px bg-brand-caramel mt-12 mb-12" />
          <p className="max-w-2xl text-brand-cream/50 font-light leading-relaxed editorial-text">
            Chaque création est le fruit d'un savoir-faire artisanal rigoureux, où les meilleurs ingrédients sont sélectionnés pour créer une symphonie de saveurs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
