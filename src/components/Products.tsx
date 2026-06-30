import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { LUXURY_EASE, WHATSAPP_LINK } from '../lib/constants';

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
    description: 'Chocolat Noir & Noix de Pécan',
    price: 'Sur Devis',
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=1200',
    details: ['Chocolat noir 70% origine unique', 'Noix de pécan torréfiées', 'Fleur de sel de Guérande']
  },
  {
    id: 2,
    name: 'Dates Farcies aux Cajou',
    description: 'Boîte de 12 pièces Prestige',
    price: 'Sur Devis',
    tag: 'Édition Limitée',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool premium sélectionnées', 'Pâte de noix de cajou maison', 'Éclats de pistache et boutons de rose']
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

    // Update CSS variables for glow effect
    cardRef.current.style.setProperty('--mouse-x', `${mouseX}px`);
    cardRef.current.style.setProperty('--mouse-y', `${mouseY}px`);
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
      transition={{ duration: 1.5, ease: LUXURY_EASE, delay: index * 0.2 }}
      className="group relative"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden glass-card rounded-2xl cursor-none"
      >
        <motion.div
          style={{ transform: "translateZ(50px)" }}
          className="absolute inset-0 z-10 pointer-events-none p-8 flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <span className="px-4 py-1.5 bg-brand-caramel/10 backdrop-blur-md border border-brand-caramel/20 text-brand-caramel text-[9px] uppercase tracking-[0.2em] font-bold rounded-full">
              {product.tag}
            </span>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-md">
              <Sparkles size={16} className="text-brand-caramel opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-3xl md:text-4xl font-serif text-brand-cream">{product.name}</h3>
              <p className="text-brand-caramel italic font-light">{product.description}</p>
            </div>
            <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-4 group-hover:translate-y-0">
              {product.details.map((detail) => (
                <span key={detail} className="text-[9px] uppercase tracking-wider bg-white/5 border border-white/10 px-3 py-1 text-brand-cream/60">
                  {detail}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="absolute inset-0 z-0 scale-110 group-hover:scale-100 transition-transform duration-[2s] ease-out"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-1000"
          />
        </motion.div>

        {/* Interactive Radial Glow */}
        <div
          className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(198, 142, 94, 0.15), transparent 40%)`
          }}
        />

        {/* Inner Border Overlay */}
        <div className="absolute inset-4 border border-white/5 pointer-events-none z-30 group-hover:border-brand-caramel/20 transition-colors duration-1000" />
      </motion.div>

      {/* Product Footer / CTA */}
      <div className="mt-10 flex items-center justify-between">
        <div className="h-px flex-1 bg-gradient-to-r from-brand-caramel/40 to-transparent mr-8" />
        <motion.a
          href={WHATSAPP_LINK}
          whileHover={{ x: 10 }}
          className="flex items-center gap-4 text-brand-cream group/link whitespace-nowrap"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold group-hover/link:text-brand-caramel transition-colors">Commander via WhatsApp</span>
          <ArrowRight size={16} className="text-brand-caramel transition-transform duration-500 group-hover/link:translate-x-2" />
        </motion.a>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      {/* Background Decorative Text */}
      <div className="absolute top-20 right-[-5%] opacity-[0.02] pointer-events-none">
        <span className="text-[20vw] font-serif italic text-brand-cream leading-none select-none">Excellence</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: LUXURY_EASE }}
            className="max-w-2xl"
          >
            <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-6 block font-bold">La Collection Signature</span>
            <h2 className="text-5xl md:text-7xl font-serif text-brand-cream leading-[1.1]">
              Nos Créations <br />
              <span className="italic font-normal">Incontournables</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: LUXURY_EASE, delay: 0.2 }}
            className="max-w-md text-brand-cream/50 font-light leading-relaxed text-lg"
          >
            Chaque pièce est façonnée avec une précision d'orfèvre, utilisant exclusivement des ingrédients d'exception pour sublimer vos moments de dégustation.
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
