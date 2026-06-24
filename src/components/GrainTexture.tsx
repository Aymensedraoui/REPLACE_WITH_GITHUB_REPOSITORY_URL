import React from 'react';

const GrainTexture: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden opacity-[0.03]">
      <div className="absolute inset-[-200%] w-[400%] h-[400%] grain-texture animate-grain" />
    </div>
  );
};

export default GrainTexture;
