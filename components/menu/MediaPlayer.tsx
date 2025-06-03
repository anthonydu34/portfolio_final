import React from 'react';

interface MediaPlayerProps {
  videoSrc: string;
  className?: string;
  isMobile?: boolean;
  showRedDot?: boolean;
  containerClassName?: string;
}

const MediaPlayer: React.FC<MediaPlayerProps> = ({
  videoSrc,
  className = '',
  isMobile = false,
  showRedDot = false,
  containerClassName = ''
}) => {
  if (isMobile) {
    return (
      <div className="p-8 flex justify-center">
        <div className="relative w-[220px] h-[140px] bg-[#dddddd] rounded-lg shadow-md border-4 border-[#999999]">
          <div className="absolute inset-2 bg-black overflow-hidden">
            <div className="relative w-full h-full">
              <video 
                src={videoSrc} 
                autoPlay
                loop
                muted
                playsInline 
                className="object-cover" 
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              </div>
            </div>
          </div>
          {showRedDot && (
            <div className="absolute bottom-[-8px] left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-red-500"></div>
          )}
        </div>
      </div>
    );
  }

  return (
    <video
      className={`absolute z-0 w-full h-full object-cover ${className}`}
      src={videoSrc}
      autoPlay
      loop
      muted
      playsInline
    />
  );
};

export default MediaPlayer;
