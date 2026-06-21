import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK, LUXURY_EASE } from '../lib/constants';

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  details: string[];
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, description, price, image, details, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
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
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: LUXURY_EASE, delay: index * 0.2 }}
      className="group relative"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative aspect-[4/5] overflow-hidden rounded-sm bg-luxury-dark perspective-1000"
      >
        <motion.div
          style={shouldReduceMotion ? {} : {
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="w-full h-full relative"
        >
          {/* Image */}
          <motion.div
            style={shouldReduceMotion ? {} : {
              transform: "translateZ(50px)",
            }}
            className="w-full h-full"
          >
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-1000 grayscale-[30%] group-hover:grayscale-0 scale-110 group-hover:scale-100"
            />
          </motion.div>

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-1000" />
          <div className="absolute inset-0 border border-white/10 group-hover:border-brand-caramel/30 transition-all duration-1000" />

          {/* Shine effect */}
          <motion.div
            style={shouldReduceMotion ? {} : {
              transform: "translateZ(80px)",
              background: "radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 80%)",
            }}
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
          />
        </motion.div>

        {/* Content Overlay */}
        <div className="absolute inset-0 p-8 flex flex-col justify-end">
          <div className="overflow-hidden mb-4 flex flex-wrap gap-2">
            {details.map((detail, i) => (
              <motion.span
                key={detail}
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                className="text-[9px] uppercase tracking-[0.2em] bg-luxury-black/60 backdrop-blur-md px-3 py-1.5 text-brand-cream/80 border border-white/5 rounded-full"
              >
                {detail}
              </motion.span>
            ))}
          </div>

          <div className="relative z-10">
            <h3 className="text-3xl font-serif text-brand-cream mb-2 group-hover:text-brand-caramel transition-colors duration-500">{name}</h3>
            <p className="text-brand-caramel/80 italic font-light tracking-wide text-sm mb-6">{description}</p>

            <motion.a
              href={WHATSAPP_LINK}
              className="flex items-center gap-4 text-brand-cream/60 group/link overflow-hidden h-6"
            >
              <div className="flex flex-col transition-transform duration-500 group-hover/link:-translate-y-6">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold h-6 flex items-center">Découvrir</span>
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold h-6 flex items-center text-brand-caramel">Commander</span>
              </div>
              <div className="w-8 h-px bg-brand-caramel/30 group-hover/link:w-12 transition-all duration-500" />
              <ArrowRight size={14} className="text-brand-caramel transition-transform group-hover/link:translate-x-1" />
            </motion.a>
          </div>
        </div>

        {/* Floating Price */}
        <div className="absolute top-8 right-8 mix-blend-difference">
          <span className="text-[10px] uppercase tracking-[0.4em] text-brand-cream/40 font-serif">{price}</span>
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute -inset-4 bg-brand-caramel/5 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
    </motion.div>
  );
};

export default ProductCard;
