import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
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

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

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
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: shouldReduceMotion ? 0 : rotateX,
          rotateY: shouldReduceMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[4/5] overflow-hidden glass-card rounded-2xl mb-10"
      >
        <motion.div
          className="w-full h-full relative"
          style={{ transform: "translateZ(50px)" }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/20 to-transparent opacity-60" />
        </motion.div>

        {/* Content Overlay */}
        <div
          className="absolute inset-0 p-10 flex flex-col justify-end"
          style={{ transform: "translateZ(80px)" }}
        >
          <div className="flex flex-wrap gap-2 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {product.details.map((detail) => (
              <span key={detail} className="text-[9px] uppercase tracking-widest bg-white/10 backdrop-blur-md px-3 py-1.5 text-brand-cream border border-white/10 rounded-full">
                {detail}
              </span>
            ))}
          </div>

          <div className="space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
            <h3 className="text-3xl md:text-4xl font-serif text-brand-cream">{product.name}</h3>
            <p className="text-brand-caramel italic font-light">{product.description}</p>
          </div>
        </div>

        {/* Interactive Glow */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
          style={{
            background: useTransform(
              [mouseXSpring, mouseYSpring],
              ([x, y]) => `radial-gradient(600px circle at ${(Number(x) + 0.5) * 100}% ${(Number(y) + 0.5) * 100}%, rgba(198, 142, 94, 0.15), transparent 40%)`
            ),
          }}
        />
      </motion.div>

      <div className="flex justify-between items-end">
        <div className="space-y-4">
          <span className="text-brand-cream/40 text-xs font-serif italic tracking-widest">{product.price}</span>
          <motion.a
            href={WHATSAPP_LINK}
            className="flex items-center gap-4 text-brand-cream group/link"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Commander</span>
            <div className="w-12 h-px bg-brand-caramel/30 group-hover/link:w-20 group-hover/link:bg-brand-caramel transition-all duration-500" />
            <ArrowRight size={14} className="text-brand-caramel group-hover/link:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center text-brand-caramel/20 group-hover:text-brand-caramel/100 group-hover:border-brand-caramel/30 transition-all duration-700">
          <Sparkles size={16} />
        </div>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: LUXURY_EASE }}
          >
            <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-6 block font-bold">La Collection Signature</span>
            <h2 className="text-5xl md:text-7xl font-serif text-brand-cream leading-tight mb-8">
              L'Excellence dans <br />
              <span className="italic text-brand-caramel">chaque détail</span>
            </h2>
            <p className="text-brand-cream/50 text-lg font-light leading-relaxed max-w-xl">
              Une sélection méticuleuse de nos créations les plus emblématiques,
              où le savoir-faire traditionnel rencontre l'innovation gourmande.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 md:gap-32">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
