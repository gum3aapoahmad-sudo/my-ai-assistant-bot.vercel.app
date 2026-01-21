
import React, { useRef, useState } from 'react';
import { Service } from '../types';

interface Props {
  service: Service;
  theme?: 'dark' | 'light';
}

const ServiceCard: React.FC<Props> = ({ service, theme }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;

    const div = divRef.current;
    const rect = div.getBoundingClientRect();

    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => {
    setOpacity(1);
  };

  const handleBlur = () => {
    setOpacity(0);
  };

  return (
    <div 
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleFocus}
      onMouseLeave={handleBlur}
      className="group glass-card hover-lift p-10 rounded-[2.5rem] flex flex-col h-full relative overflow-hidden transition-all duration-500 border border-white/5"
    >
      {/* Spotlight Effect */}
      <div 
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(245, 158, 11, 0.15), transparent 40%)`
        }}
      />

      {/* Decorative Gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl -z-10 group-hover:bg-amber-500/10 transition-colors"></div>
      
      <div className="text-6xl mb-8 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 origin-right relative z-10">
        {service.icon}
      </div>
      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <h3 className={`text-2xl font-black ${theme === 'light' ? 'text-neutral-900' : 'text-white'} group-hover:text-amber-500 transition-colors`}>
          {service.title}
        </h3>
        {service.badge && (
          <span className="bg-amber-500/20 text-amber-600 text-[10px] font-black px-3 py-1 rounded-full border border-amber-500/30 uppercase tracking-tighter">
            {service.badge}
          </span>
        )}
      </div>
      
      <p className={`${theme === 'light' ? 'text-gray-600' : 'text-gray-400'} mb-10 flex-grow leading-relaxed text-lg relative z-10`}>
        {service.description}
      </p>
      
      <div className={`mt-auto pt-8 border-t ${theme === 'light' ? 'border-black/5' : 'border-white/5'} flex justify-between items-center relative z-10`}>
        <div>
          <span className="block text-gray-500 text-xs font-bold uppercase mb-1">يبدأ من</span>
          <span className="text-3xl font-black text-amber-500 gold-glow">{service.price}</span>
        </div>
        <a 
          href={`https://wa.me/905348292352?text=أريد طلب خدمة: ${service.title}`}
          className={`w-14 h-14 ${theme === 'light' ? 'bg-black/5 text-neutral-900' : 'bg-white/5 text-white'} hover:bg-amber-500 hover:text-black rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg group-hover:shadow-amber-500/20`}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </a>
      </div>
    </div>
  );
};

export default ServiceCard;
