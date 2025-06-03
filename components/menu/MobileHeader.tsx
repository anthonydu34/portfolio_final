import React from 'react';

interface MobileHeaderProps {
  title: string;
  className?: string;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({
  title,
  className = ''
}) => {
  return (
    <div className={`py-6 text-center border-b-4 border-[#999999] ${className}`}>
      <h1 className="text-2xl tracking-widest">{title}</h1>
    </div>
  );
};

export default MobileHeader;
