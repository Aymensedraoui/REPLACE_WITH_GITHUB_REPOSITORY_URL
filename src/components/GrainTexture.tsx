import React from 'react';

const GrainTexture: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden opacity-[0.03]">
      <div className="absolute inset-[-100%] grain-texture motion-safe:animate-grain" />
    </div>
  );
};

export default GrainTexture;
