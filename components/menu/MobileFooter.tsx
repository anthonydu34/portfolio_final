import React from 'react';

interface MobileFooterProps {
  copyright: string;
  year: string;
  showTerms?: boolean;
  showPrivacy?: boolean;
  className?: string;
}

const MobileFooter: React.FC<MobileFooterProps> = ({
  copyright,
  year,
  showTerms = true,
  showPrivacy = true,
  className = ''
}) => {
  return (
    <div className={`py-6 text-center text-[10px] text-gray-500 ${className}`}>
      <p>© {year} {copyright}</p>
      <div className="mt-1 space-x-4">
        {showTerms && <span>Terms and Conditions</span>}
        {showPrivacy && <span>Privacy Policy</span>}
      </div>
    </div>
  );
};

export default MobileFooter;
