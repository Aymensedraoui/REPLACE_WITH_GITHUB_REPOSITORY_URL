import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const GrainTexture: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={false}
      animate={shouldReduceMotion ? {} : {
        x: [0, -5, 10, -15, 5, -15, 15, 0, 3, -10, 0],
        y: [0, -10, 5, -25, 25, 10, 0, 15, 35, 10, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "linear",
      }}
      className="grain-texture !fixed !inset-[-200%] !w-[500%] !h-[500%]"
    />
  );
};

export default GrainTexture;
