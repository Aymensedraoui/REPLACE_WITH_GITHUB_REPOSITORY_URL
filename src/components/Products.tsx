import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, useSpring, useMotionValue } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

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
    description: 'Boîte Prestige de 12 pièces',
    price: 'Édition Limitée',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache et boutons de rose']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 300, damping: 30 });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current || shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX: shouldReduceMotion ? 0 : rotateX,
        rotateY: shouldReduceMotion ? 0 : rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative"
    >
      <div
        style={{ transform: "translateZ(50px)" }}
        className="relative aspect-[3/4] overflow-hidden glass-card rounded-[40px] mb-8"
      >
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-1000"
          />
        </motion.div>

        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-caramel/10 via-transparent to-luxury-black/40 pointer-events-none" />

        {/* Content Overlay */}
        <div className="absolute inset-0 p-12 flex flex-col justify-end">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {product.details.map((detail) => (
                <span
                  key={detail}
                  className="text-[9px] uppercase tracking-[0.2em] bg-white/5 backdrop-blur-xl px-4 py-2 text-brand-cream/80 border border-white/10 rounded-full"
                >
                  {detail}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-brand-caramel">
              <Sparkles size={14} className="animate-subtle-pulse" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold">{product.price}</span>
            </div>
          </div>
        </div>

        {/* Border Glow */}
        <div className="absolute inset-0 border-2 border-brand-caramel/0 group-hover:border-brand-caramel/30 transition-all duration-1000 rounded-[40px] pointer-events-none" />
      </div>

      <div className="space-y-4 px-2">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <h3 className="text-4xl font-serif text-brand-cream group-hover:text-brand-caramel transition-colors duration-700">
              {product.name}
            </h3>
            <p className="text-brand-caramel italic font-light tracking-wide text-lg">
              {product.description}
            </p>
          </div>
        </div>

        <motion.a
          href="https://wa.me/212600000000"
          whileHover={{ x: 10 }}
          className="inline-flex items-center gap-4 text-brand-cream/60 hover:text-brand-caramel transition-all duration-500 group/link"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Réserver via WhatsApp</span>
          <div className="w-12 h-px bg-brand-caramel/30 group-hover/link:w-20 group-hover/link:bg-brand-caramel transition-all duration-700" />
          <ArrowRight size={14} className="text-brand-caramel" />
        </motion.a>
      </div>

      {/* Floating Background Glow */}
      <div className="absolute -inset-20 bg-brand-caramel/5 blur-[120px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none -z-10" />
    </motion.div>
  );
};

const Products: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section id="products" ref={containerRef} className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-xs font-bold block">
              La Collection Signature
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-brand-cream leading-tight">
              Nos Créations <br />
              <span className="italic text-brand-caramel">D'Exception</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="max-w-md"
          >
            <p className="text-brand-cream/50 font-light leading-relaxed text-lg mb-8">
              Chaque douceur est une invitation au voyage, façonnée avec une précision d'orfèvre et les ingrédients les plus rares.
            </p>
            <div className="w-20 h-px bg-brand-caramel/30" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-32">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={index === 1 ? "lg:mt-32" : ""}
            >
              <ProductCard product={product} index={index} />
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-between pointer-events-none select-none opacity-[0.02]">
        <motion.span
          style={{ y: y1 }}
          className="text-[20vw] font-serif italic text-brand-cream whitespace-nowrap"
        >
          Signature
        </motion.span>
        <motion.span
          style={{ y: y2 }}
          className="text-[20vw] font-serif text-brand-cream whitespace-nowrap"
        >
          Excellence
        </motion.span>
      </div>
    </section>
  );
};

export default Products;
