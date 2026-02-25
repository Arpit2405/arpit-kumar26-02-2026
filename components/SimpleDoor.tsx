import React, { useState } from 'react';

interface SimpleDoorProps {
  onOpen: () => void;
  isOpen: boolean;
}

export const SimpleDoor: React.FC<SimpleDoorProps> = ({ onOpen, isOpen }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isZooming, setIsZooming] = useState(false);

  const handleClick = () => {
    if (!isOpen) {
      setIsZooming(true);
      setTimeout(() => {
        onOpen();
      }, 800); // Wait for zoom effect before opening
    }
  };

  // Ripped Royal Blue Wallpaper Texture
  const royalWallpaperStyle = {
    backgroundColor: '#0f172a', // Deep Royal Blue Base
    backgroundImage: `
      repeating-linear-gradient(
        45deg,
        rgba(30, 58, 138, 0.1) 0px,
        rgba(30, 58, 138, 0.1) 2px,
        transparent 2px,
        transparent 8px
      ),
      radial-gradient(circle at 50% 50%, #172554 0%, #020617 100%),
      url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E")
    `,
    boxShadow: 'inset 0 0 60px rgba(0,0,0,0.9)'
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden 
        ${isOpen ? 'pointer-events-none' : 'pointer-events-auto'}
        transition-transform duration-[2000ms] ease-in-out
        ${isZooming ? 'scale-[3] opacity-0' : 'scale-100 opacity-100'}
      `}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left Door Panel */}
      <div 
        className={`absolute left-0 top-0 bottom-0 w-1/2 border-r border-blue-950/50 shadow-[10px_0_30px_rgba(0,0,0,0.8)]
          transition-transform duration-[1500ms] ease-in-out origin-left flex items-center justify-end
          ${isOpen ? '-translate-x-full' : 'translate-x-0'}
        `}
        style={royalWallpaperStyle}
      >
        {/* Ripped/Distressed Overlay Effect */}
        <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/cracked-concrete.png')] mix-blend-overlay pointer-events-none"></div>

        {/* Panel Detail - Gold Accents */}
        <div className="absolute inset-6 border border-yellow-500/20 rounded-sm shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>
        <div className="absolute inset-12 border border-yellow-500/10 rounded-sm"></div>
        
        {/* Left Handle */}
        <div className={`mr-6 w-3 h-24 bg-yellow-600/80 rounded-l-full shadow-lg transition-all duration-300 border-l border-yellow-400/30 ${isHovered && !isOpen ? 'bg-yellow-500 shadow-yellow-500/20' : ''}`}></div>

        {/* Text Content - Left */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 text-right pr-4">
             <h3 className="font-['Cinzel'] text-yellow-500/60 text-xs md:text-sm tracking-[0.3em] uppercase mb-2">Wedding</h3>
             <h1 className="font-['Great_Vibes'] text-4xl md:text-6xl text-yellow-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">Arpit</h1>
        </div>
      </div>

      {/* Right Door Panel */}
      <div 
        className={`absolute right-0 top-0 bottom-0 w-1/2 border-l border-blue-950/50 shadow-[-10px_0_30px_rgba(0,0,0,0.8)]
          transition-transform duration-[1500ms] ease-in-out origin-right flex items-center justify-start
          ${isOpen ? 'translate-x-full' : 'translate-x-0'}
        `}
        style={royalWallpaperStyle}
      >
         {/* Ripped/Distressed Overlay Effect */}
         <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/cracked-concrete.png')] mix-blend-overlay pointer-events-none"></div>

         {/* Panel Detail - Gold Accents */}
         <div className="absolute inset-6 border border-yellow-500/20 rounded-sm shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>
         <div className="absolute inset-12 border border-yellow-500/10 rounded-sm"></div>

        {/* Right Handle */}
        <div className={`ml-6 w-3 h-24 bg-yellow-600/80 rounded-r-full shadow-lg transition-all duration-300 border-r border-yellow-400/30 ${isHovered && !isOpen ? 'bg-yellow-500 shadow-yellow-500/20' : ''}`}></div>

        {/* Text Content - Right */}
        <div className="absolute left-16 top-1/2 -translate-y-1/2 text-left pl-4">
             <h3 className="font-['Cinzel'] text-yellow-500/60 text-xs md:text-sm tracking-[0.3em] uppercase mb-2">Invitation</h3>
             <h1 className="font-['Great_Vibes'] text-4xl md:text-6xl text-yellow-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">Jyoti</h1>
        </div>
      </div>

      {/* Center Heart Connector */}
      {!isOpen && (
        <div className={`absolute z-20 transition-all duration-1000 ${isHovered ? 'scale-110' : 'scale-100'}`}>
            <div className="text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)] text-2xl md:text-3xl animate-pulse">
                ❤
            </div>
        </div>
      )}

      {/* Text Hint */}
      {!isOpen && (
        <div className={`absolute z-10 text-yellow-100/60 font-serif tracking-[0.3em] uppercase text-xs transition-opacity duration-500 drop-shadow-md ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            Click to Open
        </div>
      )}
    </div>
  );
};
