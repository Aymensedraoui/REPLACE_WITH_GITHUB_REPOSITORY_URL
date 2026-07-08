import React from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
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
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=1200',
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel']
  },
  {
    id: 2,
    name: 'Dates Farcies aux Cajou',
    description: 'Boîte de 12 pièces',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Medjool Premium', 'Noix de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);

    // Update glow position
    e.currentTarget.style.setProperty("--mouse-x", `${mouseX}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${mouseY}px`);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1.2, ease: LUXURY_EASE, delay: index * 0.2 }}
      className="group relative"
    >
      <div className="perspective-1000">
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX: shouldReduceMotion ? 0 : rotateX,
            rotateY: shouldReduceMotion ? 0 : rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative aspect-[3/4] overflow-hidden glass-card rounded-[32px]"
        >
          {/* Background Image with Zoom */}
          <motion.div
            className="absolute inset-0 w-full h-full"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 1.5, ease: LUXURY_EASE }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-1000"
            />
          </motion.div>

          {/* Interactive Glow Overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(198, 142, 94, 0.15), transparent 40%)`
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/20 to-transparent opacity-80" />

          {/* Content Overlays */}
          <div className="absolute inset-0 p-10 flex flex-col justify-end" style={{ transform: "translateZ(50px)" }}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex flex-wrap gap-2 mb-6"
            >
              {product.details.map((detail) => (
                <span key={detail} className="text-[9px] uppercase tracking-[0.2em] bg-white/5 backdrop-blur-md px-3 py-1.5 text-brand-cream/80 border border-white/10 rounded-full">
                  {detail}
                </span>
              ))}
            </motion.div>

            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-3xl md:text-4xl font-serif text-brand-cream group-hover:text-brand-caramel transition-colors duration-500">{product.name}</h3>
                  <p className="text-brand-caramel italic font-light tracking-wide text-lg">{product.description}</p>
                </div>
                <span className="text-brand-cream/40 text-sm font-serif mb-1">{product.price}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* CTA Button outside the card for accessibility and clarity */}
      <motion.a
        href={WHATSAPP_LINK}
        className="mt-8 flex items-center gap-4 text-brand-cream group/link w-fit"
        whileHover={{ x: 10 }}
      >
        <div className="w-12 h-12 rounded-full border border-brand-caramel/30 flex items-center justify-center group-hover/link:bg-brand-caramel group-hover/link:border-brand-caramel transition-all duration-500">
          <MessageCircle size={18} className="text-brand-caramel group-hover/link:text-luxury-black transition-colors" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Personnaliser &</span>
          <span className="text-sm font-serif italic text-brand-caramel">Commander</span>
        </div>
        <ArrowRight size={16} className="text-brand-caramel ml-4 opacity-0 group-hover/link:opacity-100 -translate-x-4 group-hover/link:translate-x-0 transition-all" />
      </motion.a>
    </motion.div>
  );
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: LUXURY_EASE }}
          >
            <span className="text-brand-caramel tracking-[0.5em] uppercase text-xs mb-6 block font-bold">La Collection Signature</span>
            <h2 className="text-5xl md:text-7xl font-serif text-brand-cream italic mb-8">L'Éveil des Sens</h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-brand-caramel to-transparent mx-auto" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-12 max-w-2xl mx-auto text-brand-cream/40 font-light leading-relaxed text-lg"
          >
            Une sélection exclusive de nos deux créations les plus emblématiques,
            où chaque ingrédient est choisi pour sa rareté et son excellence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>

      {/* Decorative text */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 vertical-text text-[15vh] font-serif text-white/[0.02] pointer-events-none select-none italic">
        Handcrafted Excellence
      </div>
    </section>
  );
};

export default Products;
