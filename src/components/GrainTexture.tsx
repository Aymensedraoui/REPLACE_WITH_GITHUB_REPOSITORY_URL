import React from 'react';

const GrainTexture: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      <div className="grain-texture animate-grain" />
    </div>
  );
};

export default GrainTexture;
