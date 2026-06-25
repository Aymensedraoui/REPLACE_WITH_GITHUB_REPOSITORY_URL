import React from 'react';

const GrainTexture: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden">
      <div className="absolute inset-[-100%] grain-texture opacity-[0.03] animate-grain" />
    </div>
  );
};

export default GrainTexture;
