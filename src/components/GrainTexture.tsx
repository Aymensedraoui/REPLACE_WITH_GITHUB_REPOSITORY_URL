import React from 'react';

const GrainTexture: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[99] pointer-events-none overflow-hidden">
      <div className="absolute inset-[-200%] grain-texture opacity-[0.03] animate-grain" />
    </div>
  );
};

export default GrainTexture;
