import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';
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
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&q=80&w=1200',
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel de Guérande']
  },
  {
    id: 2,
    name: 'Dates Farcies aux Cajou',
    description: 'Boîte de 12 pièces',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache & Rose']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXRelative = e.clientX - rect.left;
    const mouseYRelative = e.clientY - rect.top;
    x.set(mouseXRelative / width - 0.5);
    y.set(mouseYRelative / height - 0.5);

    // Update CSS variables for glow effect
    cardRef.current.style.setProperty('--mouse-x', `${mouseXRelative}px`);
    cardRef.current.style.setProperty('--mouse-y', `${mouseYRelative}px`);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, delay: index * 0.2, ease: LUXURY_EASE }}
      className="group perspective-1000"
    >
      <div className="mb-12 relative">
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX: shouldReduceMotion ? 0 : rotateX,
            rotateY: shouldReduceMotion ? 0 : rotateY,
            transformStyle: "preserve-3d"
          }}
          className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-luxury-dark/40 border border-white/5 cursor-pointer"
        >
          {/* Product Image */}
          <motion.div
            className="absolute inset-0 z-0"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 1.5, ease: LUXURY_EASE }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700"
            />
          </motion.div>

          {/* Interactive Glow Overlay */}
          <div
            className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(198, 142, 94, 0.15), transparent 40%)`
            }}
          />

          {/* Content Overlay */}
          <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end">
            <div className="space-y-4 translate-z-20">
              <motion.div
                className="flex flex-wrap gap-2"
                animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
              >
                {product.details.map((detail) => (
                  <span key={detail} className="text-[8px] uppercase tracking-[0.2em] px-3 py-1 bg-white/5 backdrop-blur-md border border-white/10 text-brand-cream/80">
                    {detail}
                  </span>
                ))}
              </motion.div>

              <div className="h-px w-full bg-gradient-to-r from-brand-caramel/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-left" />
            </div>
          </div>
        </motion.div>

        {/* Shadow effect */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[80%] h-4 bg-brand-caramel/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      </div>

      {/* Info Section */}
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-3xl font-serif text-brand-cream mb-2 tracking-tight group-hover:text-brand-caramel transition-colors duration-500">
              {product.name}
            </h3>
            <p className="text-brand-caramel/60 italic font-light tracking-wide text-sm uppercase">
              {product.description}
            </p>
          </div>
          <span className="text-brand-cream/20 font-serif italic text-lg">{product.price}</span>
        </div>

        <motion.a
          href={WHATSAPP_LINK}
          className="inline-flex items-center gap-4 group/link"
        >
          <div className="w-12 h-12 rounded-full border border-brand-caramel/20 flex items-center justify-center group-hover/link:border-brand-caramel transition-colors duration-500">
            <MessageCircle size={18} className="text-brand-caramel" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-cream group-hover/link:text-brand-caramel transition-colors">
              Commander sur Mesure
            </span>
            <div className="flex items-center gap-2 overflow-hidden mt-0.5">
              <span className="text-[8px] uppercase tracking-[0.2em] text-brand-cream/40 group-hover/link:translate-x-1 transition-transform">
                WhatsApp Direct
              </span>
              <ArrowRight size={10} className="text-brand-caramel -translate-x-2 opacity-0 group-hover/link:translate-x-0 group-hover/link:opacity-100 transition-all" />
            </div>
          </div>
        </motion.a>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center mb-32">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: LUXURY_EASE }}
            >
              <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-6 block font-bold">
                La Collection Signature
              </span>
              <h2 className="text-5xl md:text-8xl font-serif text-brand-cream leading-[1.1] tracking-tighter">
                L'Excellence <br />
                <span className="italic text-brand-caramel">Sans Compromis</span>
              </h2>
            </motion.div>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2, ease: LUXURY_EASE }}
              className="text-brand-cream/50 font-light leading-relaxed text-lg"
            >
              Chaque création est le fruit d'une quête obsessionnelle de la perfection. Nous sélectionnons les meilleurs ingrédients mondiaux pour sublimer le savoir-faire marocain.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 lg:gap-32">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Background Decorative Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 pointer-events-none opacity-[0.02]">
          <span className="text-[30vw] font-serif font-bold italic whitespace-nowrap">Artisanal</span>
        </div>
      </div>
    </section>
  );
};

export default Products;
