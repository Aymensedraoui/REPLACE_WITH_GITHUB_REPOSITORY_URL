import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const GrainTexture: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden opacity-[0.03]">
      <motion.div
        className="absolute -inset-[100%] grain-texture"
        animate={shouldReduceMotion ? {} : {
          x: ["0%", "-5%", "-10%", "5%", "-5%", "-10%", "15%", "0%", "-15%", "10%"],
          y: ["0%", "-5%", "5%", "-10%", "15%", "5%", "0%", "10%", "0%", "5%"]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
          times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]
        }}
      />
    </div>
  );
};

export default GrainTexture;
