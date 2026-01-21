
import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('a') !== null ||
        target.closest('button') !== null
      );
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Main Dot */}
      <div 
        className="fixed top-0 left-0 w-3 h-3 bg-amber-500 rounded-full pointer-events-none z-[9999] mix-blend-difference transition-transform duration-100 ease-out"
        style={{ 
          transform: `translate(${position.x - 6}px, ${position.y - 6}px) scale(${isPointer ? 0.5 : 1})` 
        }}
      />
      {/* Trailing Ring */}
      <div 
        className={`fixed top-0 left-0 w-8 h-8 border border-amber-500 rounded-full pointer-events-none z-[9998] transition-all duration-300 ease-out ${isPointer ? 'bg-amber-500/20 scale-150 border-amber-400' : 'scale-100'}`}
        style={{ 
          transform: `translate(${position.x - 16}px, ${position.y - 16}px)` 
        }}
      />
    </>
  );
};

export default CustomCursor;
