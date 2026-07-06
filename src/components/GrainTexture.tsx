import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const GrainTexture: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="fixed inset-[-100%] z-[9999] pointer-events-none overflow-hidden">
      <motion.div
        animate={shouldReduceMotion ? {} : {
          x: ['0%', '-5%', '5%', '-2%', '2%', '0%'],
          y: ['0%', '5%', '-5%', '2%', '-2%', '0%'],
        }}
        transition={{
          duration: 0.5,
          repeat: Infinity,
          ease: "linear"
        }}
        className="w-[200%] h-[200%] opacity-[0.03] grain-texture"
      />
    </div>
  );
};

export default GrainTexture;
