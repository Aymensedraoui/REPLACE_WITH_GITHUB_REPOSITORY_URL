import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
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
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel de Guérande']
  },
  {
    id: 2,
    name: 'Dates Farcies aux Cajou',
    description: 'Boîte Prestige de 12 pièces',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool premium', 'Pâte de noix de cajou maison', 'Éclats de pistache']
  }
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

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
      transition={{ duration: 1, delay: index * 0.2, ease: LUXURY_EASE }}
      className="group relative"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-luxury-dark border border-white/5"
      >
        <motion.div
          style={{ transform: "translateZ(50px)" }}
          className="absolute inset-0 z-10 p-8 flex flex-col justify-end bg-gradient-to-t from-luxury-black via-luxury-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {product.details.map((detail) => (
                <span key={detail} className="text-[9px] uppercase tracking-widest bg-brand-caramel/20 backdrop-blur-md px-3 py-1 text-brand-cream border border-brand-caramel/20">
                  {detail}
                </span>
              ))}
            </div>
            <a
              href={WHATSAPP_LINK}
              className="flex items-center gap-3 text-brand-caramel font-bold text-[10px] uppercase tracking-[0.3em] hover:text-brand-cream transition-colors group/btn"
            >
              Personnaliser <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

        <motion.img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
        />

        <div className="absolute inset-0 bg-brand-caramel/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </motion.div>

      <div className="mt-10 flex justify-between items-start">
        <div>
          <h3 className="text-3xl font-serif text-brand-cream mb-2 group-hover:text-brand-caramel transition-colors duration-500">{product.name}</h3>
          <p className="text-brand-caramel/60 italic font-light tracking-wide text-sm">{product.description}</p>
        </div>
        <span className="text-brand-cream/30 text-[10px] uppercase tracking-widest mt-2">{product.price}</span>
      </div>

      <motion.a
        href={WHATSAPP_LINK}
        className="mt-6 flex items-center gap-3 text-brand-cream/40 hover:text-brand-caramel transition-colors group/link"
      >
        <MessageCircle size={16} />
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Commander via WhatsApp</span>
      </motion.a>
    </motion.div>
  );
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-40 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32 items-end">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-6 block font-semibold"
            >
              Collections Signatures
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8, ease: LUXURY_EASE }}
              className="text-5xl md:text-7xl font-serif text-brand-cream leading-tight"
            >
              L'Excellence du <br />
              <span className="italic text-brand-caramel">Fait-Main</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8, ease: LUXURY_EASE }}
              className="text-brand-cream/50 font-light leading-relaxed text-lg"
            >
              Chaque pièce est une œuvre d'art éphémère, confectionnée avec passion dans nos ateliers.
              Nous utilisons uniquement les ingrédients les plus nobles pour garantir une expérience gustative d'exception.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 lg:gap-32">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>

      {/* Decorative background text */}
      <div className="absolute top-1/2 -right-20 -translate-y-1/2 hidden xl:block">
        <span className="vertical-text text-[150px] font-serif text-white/[0.02] pointer-events-none select-none">
          DOUCEURS
        </span>
      </div>
    </section>
  );
};

export default Products;
