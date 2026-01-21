
import React from 'react';

interface Props {
  theme?: 'dark' | 'light';
  toggleTheme?: () => void;
}

const Navbar: React.FC<Props> = ({ theme, toggleTheme }) => {
  return (
    <nav className={`fixed top-0 w-full z-50 ${theme === 'light' ? 'bg-white/90 shadow-sm' : 'bg-black/80'} backdrop-blur-md border-b ${theme === 'light' ? 'border-black/5' : 'border-white/10'} transition-all duration-500`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-black gold-text">حلبي للخدمات</span>
          </div>
          <div className="hidden md:block">
            <div className="flex space-x-8 space-x-reverse">
              <a href="#hero" className={`hover:text-amber-500 transition-colors font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>الرئيسية</a>
              <a href="#services" className={`hover:text-amber-500 transition-colors font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>الخدمات</a>
              <a href="#portfolio" className={`hover:text-amber-500 transition-colors font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>الأعمال</a>
              <a href="#video-gallery" className={`hover:text-amber-500 transition-colors font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>فيديو</a>
              <a href="#contact" className={`hover:text-amber-500 transition-colors font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>اتصل بنا</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all ${theme === 'light' ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' : 'bg-white/5 text-amber-400 hover:bg-white/10'}`}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
              )}
            </button>
            <a 
              href="https://wa.me/905348292352" 
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg"
            >
              اطلب الآن
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
