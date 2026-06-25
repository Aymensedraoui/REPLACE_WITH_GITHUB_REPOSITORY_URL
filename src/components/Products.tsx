import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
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
    name: 'Dates Farcies',
    description: 'Boîte de 12 pièces Prestige',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=800',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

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
      transition={{ duration: 1.2, delay: index * 0.2, ease: LUXURY_EASE }}
      className="group relative"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[4/5] w-full overflow-hidden glass-card transition-all duration-500"
      >
        <motion.div
          style={{ transform: "translateZ(50px)" }}
          className="absolute inset-0 z-10 p-8 flex flex-col justify-between pointer-events-none"
        >
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 border border-brand-caramel/30 flex items-center justify-center">
              <Star size={14} className="text-brand-caramel" />
            </div>
            <span className="text-[10px] uppercase tracking-ultra-wide text-brand-cream/40 font-bold">
              Edition Limitée
            </span>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {product.details.map((detail) => (
                <span key={detail} className="text-[8px] uppercase tracking-widest bg-brand-caramel text-luxury-black px-2 py-1 font-bold">
                  {detail}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700 scale-110 group-hover:scale-100"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent" />

        {/* Glow effect on hover */}
        <div className="absolute -inset-20 bg-brand-caramel/10 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      </motion.div>

      <div className="mt-8 flex justify-between items-end">
        <div>
          <h3 className="text-3xl font-serif text-brand-cream mb-2 group-hover:text-brand-caramel transition-colors duration-500">
            {product.name}
          </h3>
          <p className="text-brand-caramel italic font-light tracking-wide text-sm">
            {product.description}
          </p>
        </div>
        <span className="text-brand-cream/20 font-serif italic text-lg">
          {product.price}
        </span>
      </div>

      <motion.a
        href={WHATSAPP_LINK}
        className="mt-6 inline-flex items-center gap-4 group/link"
      >
        <span className="text-[10px] uppercase tracking-ultra-wide font-bold text-brand-cream/60 group-hover/link:text-brand-caramel transition-colors">
          Réserver via WhatsApp
        </span>
        <div className="w-8 h-px bg-brand-caramel/30 group-hover/link:w-16 group-hover/link:bg-brand-caramel transition-all duration-500" />
        <ArrowRight size={14} className="text-brand-caramel" />
      </motion.a>
    </motion.div>
  );
};

const Products: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="products" ref={containerRef} className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      {/* Background Text */}
      <motion.div
        style={{ y }}
        className="absolute top-20 right-0 text-[20vw] font-serif text-stroke opacity-5 whitespace-nowrap pointer-events-none select-none"
      >
        COLLECTION 2024
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: LUXURY_EASE }}
              className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] font-bold mb-6 block"
            >
              Les Incontournables
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2, ease: LUXURY_EASE }}
              className="text-5xl md:text-8xl font-serif text-brand-cream leading-none"
            >
              Nos Créations <br />
              <span className="italic text-brand-caramel">Signatures</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4, ease: LUXURY_EASE }}
            className="max-w-sm text-brand-cream/40 font-light leading-relaxed text-lg"
          >
            Chaque pièce est une œuvre d'art, confectionnée à la main avec les ingrédients les plus nobles pour une expérience gustative inoubliable.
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
