import React from 'react';

interface BadgeComponentProps {
  backgroundImage: string;
  videoSrc: string;
  className?: string;
}

const BadgeComponent: React.FC<BadgeComponentProps> = ({
  backgroundImage,
  videoSrc,
  className = ''
}) => {
  return (
    <div 
      className={`absolute opacity-0 lg:opacity-100 2xl:w-[30rem] 2xl:h-[30rem] xl:w-[25rem] xl:h-[25rem] lg:w-[20rem] lg:h-[20rem] top-0 xl:right-[10vw] lg:right-[10vw] 2xl:right-[15vw] flex justify-center items-center ${className}`}
      style={{
        backgroundImage: `url('${backgroundImage}')`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >    
      <div className='flex items-center justify-center flex-col h-full w-[98%]'>
        <div className='w-[100%] h-[52%]'></div>
        <div className='w-[100%] h-[48%]'>
          <video
            className="z-50 rounded-br-2xl rounded-bl-2xl w-[100%] h-[100%] object-cover"
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </div> 
    </div>
  );
};

export default BadgeComponent;
