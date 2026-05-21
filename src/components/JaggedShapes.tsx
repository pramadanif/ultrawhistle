import React, { useEffect, useState } from 'react';

export function JaggedShapes({ color = 'fill-fifa-red/30', className = '' }: { color?: string, className?: string }) {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    // Very slow continuous rotation
    const interval = setInterval(() => {
      setRotation(prev => (prev + 0.1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`absolute top-0 right-0 bottom-0 left-0 overflow-hidden pointer-events-none z-0 ${className}`}>
      {/* Starburst 1 */}
      <svg 
        className="absolute top-[-20%] left-[-10%] w-[80%] h-[120%] opacity-80" 
        style={{ transform: `rotate(${rotation}deg)`, transformOrigin: 'center' }}
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
      >
        <polygon className={color} points="50,0 60,30 100,20 70,50 90,90 50,70 10,90 30,50 0,20 40,30" />
      </svg>
      
      {/* Starburst 2 */}
      <svg 
        className="absolute top-[10%] right-[-10%] w-[60%] h-[100%] opacity-60" 
        style={{ transform: `rotate(${-rotation * 1.5}deg)`, transformOrigin: 'center' }}
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
      >
        <polygon className={color} points="50,5 65,35 95,25 75,55 85,95 50,75 15,95 25,55 5,25 35,35" />
      </svg>

      {/* Spikes */}
      <svg 
        className="absolute bottom-[-20%] left-[20%] w-[100%] h-[60%] opacity-90" 
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
      >
        <polygon className={color} points="0,100 10,20 30,100 45,10 60,100 80,30 100,100" />
      </svg>
    </div>
  );
}
