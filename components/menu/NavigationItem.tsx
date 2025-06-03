import React from 'react';
import { useRouter } from 'next/navigation';

interface NavigationItemProps {
  href: string;
  iconSrc: string;
  iconAlt: string;
  label: string;
  labelColor?: string;
  isMobile?: boolean;
  onClick?: () => void;
  iconClassName?: string;
}

const NavigationItem: React.FC<NavigationItemProps> = ({
  href,
  iconSrc,
  iconAlt,
  label,
  labelColor = 'text-black',
  isMobile = false,
  onClick,
  iconClassName = ''
}) => {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      router.push(href);
      if (!isMobile) {
        window.scrollTo(0, 0);
      }
    }
  };

  if (isMobile) {
    return (
      <a href={href} className="flex flex-col items-center p-2">
        <div className="w-16 h-16 flex items-center justify-center">
          <img 
            src={iconSrc} 
            alt={iconAlt} 
            width={50} 
            height={50} 
            className="select-none" 
            draggable={false} 
          />
        </div>
        <span className={`${labelColor} text-xs mt-2 select-none`}>{label}</span>
      </a>
    );
  }

  return (
    <div className='w-full h-full flex justify-start items-end'>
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
            className="w-20 h-20 md:w-36 md:h-28 select-none" 
            src={label} 
            alt="" 
            draggable={false} 
          />
        </div>
      </div>
    </div>
  );
};

export default NavigationItem;
