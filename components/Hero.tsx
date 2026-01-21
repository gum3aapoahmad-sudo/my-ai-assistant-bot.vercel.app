
import React, { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../constants';

interface Props {
  theme?: 'dark' | 'light';
}

const Hero: React.FC<Props> = ({ theme }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden transition-colors duration-500 group">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, index) => (
          <div 
            key={slide.id} 
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img 
              src={slide.image} 
              alt={slide.alt} 
              className={`w-full h-full object-cover object-center transform transition-transform duration-[10000ms] ease-out ${index === currentSlide ? 'scale-110' : 'scale-100'} ${theme === 'light' ? 'grayscale-[0.2]' : 'grayscale-[0.3]'}`}
            />
          </div>
        ))}

        {/* Dynamic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-color)] via-transparent to-[var(--bg-color)] z-10"></div>
        <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'light' ? 'from-white/50' : 'from-black/80'} via-transparent to-transparent z-10`}></div>
        <div className={`absolute inset-0 ${theme === 'light' ? 'bg-white/20' : 'bg-black/50'} z-10`}></div>
        
        {/* Cinematic Vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.5)] z-10"></div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-20 px-4">
        <div className={`inline-flex items-center gap-3 px-6 py-2 mb-8 rounded-full ${theme === 'light' ? 'bg-black/5 border-black/10' : 'bg-white/5 border-white/10'} text-amber-600 text-xs md:text-sm font-black tracking-[0.3em] uppercase backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-1000`}>
          <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-pulse shadow-[0_0_10px_#f59e0b]"></span>
          JUMAA HALABI • المونتاج السينمائي الاحترافي
        </div>
        
        <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-black mb-6 leading-[0.9] tracking-tighter animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <span className={`block ${theme === 'light' ? 'text-neutral-900' : 'text-white'} drop-shadow-[0_10px_10px_rgba(0,0,0,0.1)]`}>حلبي</span>
          <span className="gold-text gold-glow block mt-4 drop-shadow-[0_0_30px_rgba(251,191,36,0.3)]">للإنتاج</span>
        </h1>
        
        <p className={`text-xl md:text-3xl ${theme === 'light' ? 'text-gray-700' : 'text-gray-300'} mb-12 leading-relaxed max-w-4xl mx-auto font-light animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200`}>
          حوّل لقطاتك العادية إلى تحفة فنية تخطف الأنفاس بلمسة <span className={`${theme === 'light' ? 'text-black' : 'text-white'} font-black italic`}>جمعة محيميد</span>. خبرة سنوات في المونتاج السينمائي والذكاء الاصطناعي.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
          <a 
            href="#video-gallery" 
            className="group relative px-14 py-6 bg-amber-500 hover:bg-amber-600 text-black font-black rounded-2xl text-xl transition-all shadow-[0_20px_40px_-10px_rgba(251,191,36,0.5)] hover:-translate-y-1 active:scale-95 flex items-center gap-4"
          >
            <span className="relative z-10">شاهد معرض الفيديو</span>
            <svg className="w-7 h-7 transform rotate-180 group-hover:translate-x-[-6px] transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </a>
          
          <a 
            href="https://wa.me/905348292352"
            target="_blank"
            className={`group px-12 py-6 ${theme === 'light' ? 'bg-black/5 hover:bg-black/10 border-black/10 text-neutral-900' : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'} rounded-2xl text-xl font-black transition-all backdrop-blur-md flex items-center gap-4 hover:-translate-y-1 active:scale-95`}
          >
            <span>اطلب خدمتك الآن</span>
            <span className="text-amber-500 group-hover:scale-125 transition-transform">💎</span>
          </a>
        </div>

        {/* Cinematic Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce">
           <span className="text-[10px] text-gray-500 font-black tracking-[0.5em] uppercase vertical-lr">SCROLL</span>
           <div className="w-[2px] h-12 bg-gradient-to-b from-amber-500 to-transparent"></div>
        </div>

        {/* Slider Navigation Dots */}
        <div className="absolute bottom-10 right-10 flex flex-col gap-3 z-30">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-1.5 transition-all duration-300 rounded-full ${index === currentSlide ? 'h-8 bg-amber-500' : 'h-1.5 bg-white/30 hover:bg-white/60'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <style>{`
        .vertical-lr {
          writing-mode: vertical-lr;
        }
      `}</style>
    </section>
  );
};

export default Hero;
