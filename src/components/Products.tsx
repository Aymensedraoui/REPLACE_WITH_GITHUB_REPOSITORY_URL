import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ShoppingBag } from 'lucide-react';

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

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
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
      transition={{ duration: 1, delay: index * 0.2 }}
      className="group perspective-1000"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative aspect-[4/5] overflow-hidden glass-card rounded-[40px] mb-10 transition-shadow duration-700 group-hover:shadow-[0_20px_80px_rgba(198,142,94,0.15)]"
      >
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-1000 grayscale-[0.3] group-hover:grayscale-0"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-90 group-hover:opacity-40 transition-opacity duration-1000" />

        {/* Detail Badges */}
        <div className="absolute top-8 right-8 flex flex-col gap-3">
          {product.details.map((detail, i) => (
            <motion.span
              key={detail}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-[9px] uppercase tracking-widest bg-luxury-black/40 backdrop-blur-xl px-4 py-2 text-brand-cream/80 border border-white/10 rounded-full"
            >
              {detail}
            </motion.span>
          ))}
        </div>

        {/* Hover Action */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
           <div className="w-20 h-20 bg-brand-caramel rounded-full flex items-center justify-center text-luxury-black scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
              <ShoppingBag size={24} />
           </div>
        </div>

        {/* Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none"
          animate={{
            opacity: [0, 0.5, 0],
            translateX: ['-100%', '100%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 5,
          }}
        />
      </motion.div>

      <div className="space-y-4 px-4">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-brand-caramel/60 text-[10px] uppercase tracking-[0.3em] font-bold block mb-2">Exclusivité</span>
            <h3 className="text-4xl font-serif text-brand-cream group-hover:text-brand-caramel transition-colors duration-500">{product.name}</h3>
          </div>
          <span className="text-brand-caramel font-serif italic text-lg">{product.price}</span>
        </div>

        <p className="text-brand-cream/40 font-light italic text-lg leading-relaxed">{product.description}</p>

        <motion.a
          href="https://wa.me/212600000000"
          className="flex items-center gap-4 text-brand-cream/60 group/link pt-4"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold group-hover/link:text-brand-caramel transition-colors">Commander via WhatsApp</span>
          <div className="flex-grow h-px bg-white/5 group-hover/link:bg-brand-caramel/30 transition-all duration-500" />
          <ArrowRight size={18} className="text-brand-caramel group-hover/link:translate-x-2 transition-transform" />
        </motion.a>
      </div>
    </motion.div>
  );
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      {/* Decorative Text background */}
      <div className="absolute top-40 left-0 w-full pointer-events-none opacity-[0.02] select-none overflow-hidden whitespace-nowrap">
        <span className="text-[300px] font-serif italic">Signature Collection</span>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-brand-caramel tracking-[0.5em] uppercase text-[10px] mb-6 block font-bold">L'Excellence du Goût</span>
            <h2 className="text-5xl md:text-8xl font-serif text-brand-cream mb-8">Collection <span className="italic text-brand-caramel">Prestige</span></h2>
            <div className="w-24 h-1 bg-brand-caramel/30 mx-auto rounded-full" />
          </motion.div>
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
