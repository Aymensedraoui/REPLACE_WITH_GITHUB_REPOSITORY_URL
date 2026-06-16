import React, { useRef } from 'react';
import { motion, useSpring } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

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
    category: 'Sweets Signatures',
    name: 'Signature Cookie',
    description: 'Une fusion parfaite entre l\'intensité du chocolat noir et le croquant des noix de pécan.',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=1200',
    details: ['Chocolat Noir 70%', 'Noix de Pécan', 'Beurre AOP']
  },
  {
    id: 2,
    category: 'Maison de Douceurs',
    name: 'Dates Farcies',
    description: 'Dattes Medjool d\'exception garnies d\'une crème de cajou onctueuse et parsemées d\'éclats.',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool', 'Noix de Cajou', 'Éclats de Rose']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useSpring(0, { stiffness: 100, damping: 30 });
  const y = useSpring(0, { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = (mouseX / width - 0.5) * 20;
    const yPct = (mouseY / height - 0.5) * -20;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, delay: index * 0.2 }}
      className="group relative"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1000 }}
        className="relative block"
      >
        <motion.div
          style={{ rotateX: y, rotateY: x }}
          className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden glass-card rounded-[32px] cursor-pointer"
        >
          {/* Product Image */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
            className="w-full h-full"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700" />

          {/* Subtle Glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-[radial-gradient(circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(198,142,94,0.15),transparent_50%)] pointer-events-none" />

          {/* Product Info Overlay */}
          <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-px bg-brand-caramel/60" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-caramel font-semibold">
                {product.category}
              </span>
            </motion.div>

            <h3 className="text-4xl md:text-5xl font-serif text-brand-cream leading-none tracking-tight">
              {product.name}
            </h3>

            <div className="flex flex-wrap gap-2 pt-2">
              {product.details.map((detail, i) => (
                <span
                  key={i}
                  className="px-3 py-1 border border-white/10 rounded-full text-[9px] uppercase tracking-widest text-brand-cream/40 bg-white/5 backdrop-blur-md"
                >
                  {detail}
                </span>
              ))}
            </div>
          </div>

          {/* Reveal Button */}
          <div className="absolute top-8 right-8">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 45 }}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-brand-caramel"
            >
              <ArrowUpRight size={20} />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="mt-8 flex justify-between items-end px-4">
        <div className="max-w-[70%]">
          <p className="text-brand-cream/50 font-light leading-relaxed text-sm md:text-base">
            {product.description}
          </p>
        </div>
        <div className="text-right">
          <span className="block text-[10px] uppercase tracking-widest text-brand-cream/30 mb-1">Prix</span>
          <span className="text-brand-caramel font-serif text-lg">{product.price}</span>
        </div>
      </div>

      <motion.a
        href="https://wa.me/212600000000"
        className="mt-8 inline-flex items-center gap-3 text-brand-cream hover:text-brand-caramel transition-all duration-500 group/link px-4"
      >
        <span className="text-xs uppercase tracking-[0.3em] font-bold">Commander via WhatsApp</span>
        <div className="w-8 h-px bg-brand-caramel/40 group-hover/link:w-16 transition-all duration-500" />
        <Sparkles size={14} className="text-brand-caramel group-hover/link:animate-pulse" />
      </motion.a>
    </motion.div>
  );
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-32 px-6 bg-luxury-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-caramel/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 mb-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-6 block font-bold">
                Collections d'Exception
              </span>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-cream leading-none tracking-tight">
                Nos <span className="italic text-brand-caramel">Créations</span> <br />
                Signatures
              </h2>
            </motion.div>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-brand-cream/50 font-light leading-relaxed text-lg"
            >
              Chaque douceur est le résultat d'un savoir-faire artisanal méticuleux, utilisant uniquement les ingrédients les plus nobles pour sublimer vos moments de dégustation.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>

      {/* Background visual element */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-caramel/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};

export default Products;
