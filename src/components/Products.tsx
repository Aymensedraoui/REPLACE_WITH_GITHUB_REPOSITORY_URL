import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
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
    details: ['Chocolat noir 70%', 'Noix de pécan torréfiées', 'Fleur de sel']
  },
  {
    id: 2,
    name: 'Dattes Farcies',
    description: 'Boîte de 12 pièces — Cajou & Rose',
    price: 'Sur Devis',
    image: 'https://images.unsplash.com/photo-1596560548464-f01068e3c70c?auto=format&fit=crop&q=80&w=1200',
    details: ['Dattes Medjool', 'Noix de cajou', 'Boutons de rose']
  }
];

const Products: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="products" className="py-40 px-6 bg-luxury-black relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col mb-32 relative">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
            className="max-w-2xl"
          >
            <span className="text-brand-caramel tracking-[0.4em] uppercase text-[10px] mb-6 block font-bold">
              Collections Privées
            </span>
            <h2 className="text-5xl md:text-8xl font-serif text-brand-cream leading-tight mb-8">
              Nos Créations <br />
              <span className="italic text-brand-caramel">Emblématiques</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4, ease: LUXURY_EASE }}
            className="md:absolute md:bottom-0 md:right-0 max-w-md mt-8 md:mt-0"
          >
            <p className="text-brand-cream/40 font-light leading-relaxed text-lg italic">
              "L'alliance subtile des saveurs traditionnelles et de l'artisanat contemporain pour des instants de dégustation uniques."
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: LUXURY_EASE, delay: index * 0.2 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-12 glass-card rounded-sm">
                <motion.div
                  className="w-full h-full"
                  whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                  transition={{ duration: 1.5, ease: LUXURY_EASE }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-1000"
                  />
                </motion.div>

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-1000" />

                {/* 3D Tilt Hover Effect - Simplified with CSS for performance */}
                <div className="absolute inset-0 pointer-events-none border border-brand-caramel/0 group-hover:border-brand-caramel/20 transition-all duration-1000" />

                {/* Product Tags */}
                <div className="absolute top-8 right-8 overflow-hidden">
                   <motion.div
                    initial={{ x: 100 }}
                    whileInView={{ x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 1, ease: LUXURY_EASE }}
                    className="flex flex-col gap-2 items-end"
                  >
                    {product.details.map((detail) => (
                      <span key={detail} className="text-[9px] uppercase tracking-[0.2em] bg-luxury-black/40 backdrop-blur-md px-4 py-2 text-brand-cream/80 border border-white/5">
                        {detail}
                      </span>
                    ))}
                  </motion.div>
                </div>

                {/* Hover Glow */}
                <div className="absolute -inset-20 bg-brand-caramel/5 blur-[120px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
              </div>

              <div className="flex justify-between items-end mb-8 relative">
                <div className="space-y-4">
                  <h3 className="text-4xl md:text-5xl font-serif text-brand-cream group-hover:text-brand-caramel transition-colors duration-700 leading-none">
                    {product.name}
                  </h3>
                  <p className="text-brand-caramel/60 uppercase tracking-[0.25em] text-[10px] font-bold">
                    {product.description}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-brand-cream/20 text-xs uppercase tracking-widest font-serif">Prix</span>
                  <div className="text-brand-cream/60 font-serif text-lg">{product.price}</div>
                </div>
              </div>

              <motion.a
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-6 text-brand-cream group/link py-2"
              >
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold group-hover/link:text-brand-caramel transition-colors">
                  Personnaliser via WhatsApp
                </span>
                <div className="relative flex items-center">
                  <div className="w-12 h-px bg-brand-caramel/30 group-hover/link:w-20 group-hover/link:bg-brand-caramel transition-all duration-700" />
                  <ArrowRight size={14} className="text-brand-caramel absolute -right-2 opacity-0 group-hover/link:opacity-100 group-hover/link:right-[-20px] transition-all duration-700" />
                </div>
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
