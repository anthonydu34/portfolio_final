import React from 'react';
import { useRouter } from 'next/navigation';

interface DesktopNavigationItemProps {
  href: string;
  iconSrc: string;
  iconAlt: string;
  labelImageSrc: string;
  labelImageAlt?: string;
  onClick?: () => void;
  iconClassName?: string;
  labelClassName?: string;
  containerClassName?: string;
}

const DesktopNavigationItem: React.FC<DesktopNavigationItemProps> = ({
  href,
  iconSrc,
  iconAlt,
  labelImageSrc,
  labelImageAlt = '',
  onClick,
  iconClassName = '',
  labelClassName = 'w-20 h-20 md:w-36 md:h-28',
  containerClassName = 'w-full h-full flex justify-start items-end'
}) => {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      router.push(href);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className={containerClassName}>
      <div 
        className="flex justify-center hover:scale-110 items-center cursor-pointer md:justify-start md:items-end md:w-72 md:h-72" 
        onClick={handleClick}
      >        <div className='w-full h-full flex justify-end items-center flex-col'>
          <img 
            className={`w-20 h-20 md:w-10 md:h-10 mb-1 scale-200 select-none ${iconClassName}`} 
            src={iconSrc} 
            alt={iconAlt} 
            draggable={false}
          />
          <img 
            className={`select-none ${labelClassName}`} 
            src={labelImageSrc} 
            alt={labelImageAlt} 
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
};

export default DesktopNavigationItem;
