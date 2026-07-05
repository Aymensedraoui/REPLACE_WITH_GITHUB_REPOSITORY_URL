import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const GrainTexture: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.03] grain-texture mix-blend-overlay" />
    );
  }

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden">
      <motion.div
        animate={{
          x: ['0%', '-5%', '-15%', '7%', '-5%', '-15%', '15%', '0%', '3%', '-10%', '0%'],
          y: ['0%', '-10%', '5%', '-25%', '25%', '10%', '0%', '15%', '35%', '10%', '0%'],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute -inset-[200%] opacity-[0.05] grain-texture mix-blend-overlay"
      />
    </div>
  );
};

export default GrainTexture;
