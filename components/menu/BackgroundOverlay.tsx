import React from 'react';

interface BackgroundOverlayProps {
  backgroundImage: string;
  className?: string;
  zIndex?: string;
}

const BackgroundOverlay: React.FC<BackgroundOverlayProps> = ({
  backgroundImage,
  className = '',
  zIndex = 'z-30'
}) => {
  return (
    <div
      className={`absolute inset-0 ${zIndex} pointer-events-none w-full min-h-screen h-full ${className}`}
      style={{
        backgroundImage: `url('${backgroundImage}')`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    />
  );
};

export default BackgroundOverlay;
