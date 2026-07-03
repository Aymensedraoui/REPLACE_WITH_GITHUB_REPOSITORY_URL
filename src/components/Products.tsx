import React, { useRef, useState } from 'react';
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
    price: 'Collection Privée',
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=800',
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel de Guérande']
  },
  {
    id: 2,
    name: 'Dates Farcies',
    description: 'Boîte de 12 pièces — Prestige',
    price: 'Collection Privée',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=800',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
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
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);

    // Update CSS variables for glow effect
    cardRef.current.style.setProperty('--mouse-x', `${mouseX}px`);
    cardRef.current.style.setProperty('--mouse-y', `${mouseY}px`);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: shouldReduceMotion ? 0.8 : 1.2, ease: LUXURY_EASE, delay: index * 0.2 }}
      className="group perspective-1000"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={shouldReduceMotion ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] overflow-hidden glass-card mb-10 rounded-sm"
      >
        {/* Interactive Glow Orb */}
        <div
          className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(198,142,94,0.15), transparent 40%)`
          }}
        />

        <motion.div
          className="w-full h-full"
          animate={shouldReduceMotion ? {} : { scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-80" />

        <div className="absolute bottom-10 left-10 right-10 z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 20 }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            className="flex flex-wrap gap-2"
          >
            {product.details.map((detail) => (
              <span key={detail} className="text-[9px] uppercase tracking-widest bg-white/5 backdrop-blur-md px-3 py-1.5 text-brand-cream/80 border border-white/10">
                {detail}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-brand-caramel/60 text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Incontournable</span>
            <h3 className="text-3xl md:text-4xl font-serif text-brand-cream group-hover:text-brand-caramel transition-colors duration-700">{product.name}</h3>
          </div>
          <span className="text-brand-caramel font-serif italic text-lg">{product.price}</span>
        </div>

        <p className="text-brand-cream/40 font-light italic text-sm">{product.description}</p>

        <motion.a
          href={WHATSAPP_LINK}
          className="flex items-center gap-4 text-brand-cream mt-4 group/link w-fit"
        >
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover/link:border-brand-caramel group-hover/link:bg-brand-caramel group-hover/link:text-luxury-black transition-all duration-500">
            <ArrowRight size={18} />
          </div>
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Personnaliser ma commande</span>
        </motion.a>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      {/* Decorative Text */}
      <div className="absolute top-40 right-[-5%] vertical-text pointer-events-none opacity-[0.03] select-none">
        <span className="text-[15rem] font-serif text-brand-cream font-bold">COLLECTION</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col gap-6 mb-32">
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0.8 : 1.2, ease: LUXURY_EASE }}
          >
            <div className="flex items-center gap-4 mb-4">
              <Sparkles size={16} className="text-brand-caramel motion-safe:animate-subtle-pulse" />
              <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold">Sélection Prestige</span>
            </div>
            <h2 className="text-5xl md:text-8xl font-serif text-brand-cream leading-tight">
              Nos Créations <br />
              <span className="italic text-brand-caramel">Signatures</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0.8 : 1.2, delay: 0.2, ease: LUXURY_EASE }}
            className="max-w-xl text-brand-cream/50 font-light leading-relaxed text-lg"
          >
            Chaque pièce est une œuvre d'orfèvrerie gustative, façonnée à la main
            dans nos ateliers pour sublimer vos moments d'exception.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
