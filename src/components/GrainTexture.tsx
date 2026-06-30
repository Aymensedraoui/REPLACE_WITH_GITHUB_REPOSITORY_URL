import React from 'react';

const GrainTexture: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.03] mix-blend-overlay overflow-hidden">
      <div className="absolute inset-[-200%] grain-texture animate-grain" />
    </div>
  );
};

export default GrainTexture;
