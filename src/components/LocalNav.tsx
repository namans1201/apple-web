import { useState, useEffect } from 'react';

export function LocalNav() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Switch border based on scroll position
      setIsSticky(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`w-full z-40 bg-[rgba(29,29,31,0.72)] backdrop-blur-md transition-all duration-300 fixed top-[44px] ${isSticky ? 'border-b border-[#424245]' : 'border-transparent'}`}>
      <div className="max-w-[1024px] mx-auto h-[52px] px-4 flex items-center justify-between">
        <h2 className="text-[21px] flex-none font-semibold tracking-tight text-white hover:opacity-80 cursor-pointer">
          Final Cut Pro
        </h2>
        
        <div className="flex items-center gap-6 text-xs">
          <a href="#" className="hidden sm:block text-apple-gray hover:text-white transition-colors">Explore Apple Creator Studio</a>
          <button className="bg-white text-black px-3 py-1 rounded-full font-medium hover:scale-105 transition-transform">
            Try it free
          </button>
        </div>
      </div>
    </nav>
  );
}
