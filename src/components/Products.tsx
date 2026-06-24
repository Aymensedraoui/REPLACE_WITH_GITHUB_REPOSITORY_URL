import React from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  details: string[];
  tag: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Signature Cookie',
    description: 'Chocolate Noir & Noix de Pécan',
    tag: 'L\'Original',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=1200',
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel de Guérande']
  },
  {
    id: 2,
    name: 'Dates Farcies aux Cajou',
    description: 'Boîte de 12 pièces',
    tag: 'Le Prestige',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache et boutons de rose']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [10, -10]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-10, 10]), { stiffness: 100, damping: 30 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXRelative = e.clientX - rect.left;
    const mouseYRelative = e.clientY - rect.top;
    mouseX.set(mouseXRelative / width - 0.5);
    mouseY.set(mouseYRelative / height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1.2, ease: LUXURY_EASE, delay: index * 0.2 }}
      className="group perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] overflow-hidden glass-card mb-10 transition-shadow duration-700 group-hover:shadow-[0_20px_50px_rgba(198,142,94,0.15)]"
      >
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-1000"
          />
        </motion.div>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-1000" />
        <div className="absolute inset-0 border border-brand-caramel/10 group-hover:border-brand-caramel/30 transition-colors duration-1000" />

        {/* Content Tags */}
        <div className="absolute top-8 right-8 overflow-hidden">
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="bg-brand-caramel/20 backdrop-blur-md px-4 py-1 border border-brand-caramel/30"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-caramel">
              {product.tag}
            </span>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-10 right-10 flex flex-col gap-4">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            className="flex flex-wrap gap-2"
          >
            {product.details.map((detail) => (
              <span key={detail} className="text-[9px] uppercase tracking-widest bg-white/5 backdrop-blur-sm px-3 py-1 text-brand-cream/60 border border-white/5">
                {detail}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Hover Glow Effect */}
        <div className="absolute -inset-20 bg-brand-caramel/5 blur-[120px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
      </motion.div>

      <div className="flex justify-between items-end px-2">
        <div className="space-y-3">
          <h3 className="text-4xl font-serif text-brand-cream group-hover:text-brand-caramel transition-colors duration-700">{product.name}</h3>
          <p className="text-brand-caramel/60 italic font-light text-lg tracking-wide">{product.description}</p>
        </div>
        <div className="text-right">
          <span className="block text-[10px] uppercase tracking-[0.3em] text-brand-cream/30 mb-2 font-bold">Prix</span>
          <span className="text-xl font-serif text-brand-cream">{product.price}</span>
        </div>
      </div>

      <motion.a
        href={WHATSAPP_LINK}
        whileHover={{ x: 10 }}
        className="mt-8 inline-flex items-center gap-4 text-brand-cream/80 hover:text-brand-caramel transition-colors group/link px-2"
      >
        <span className="text-xs uppercase tracking-[0.4em] font-bold">Personnaliser ma commande</span>
        <div className="w-12 h-px bg-brand-caramel/30 group-hover/link:w-20 group-hover/link:bg-brand-caramel transition-all duration-700" />
        <ArrowRight size={18} className="text-brand-caramel" />
      </motion.a>
    </motion.div>
  );
};

const Products: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -100]);

  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      {/* Background Section Title Parallax */}
      <motion.div
        style={{ y }}
        className="absolute top-20 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-[0.02] pointer-events-none select-none"
      >
        <span className="text-[20vw] font-serif font-bold uppercase tracking-tighter">Collections</span>
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: LUXURY_EASE }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles size={16} className="text-brand-caramel animate-subtle-pulse" />
              <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold">Sélection Signature</span>
            </div>
            <h2 className="text-5xl md:text-8xl font-serif text-brand-cream leading-tight italic">
              Nos <span className="not-italic text-brand-caramel">Icônes</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: LUXURY_EASE, delay: 0.2 }}
            className="max-w-md text-brand-cream/50 font-light text-xl leading-relaxed italic"
          >
            "L'équilibre parfait entre l'héritage marocain et l'audace contemporaine."
          </motion.p>
        </div>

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
