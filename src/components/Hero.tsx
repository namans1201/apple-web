import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax and fade transforms for hero elements
  const yText = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacityText = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  
  // The Mac scales up and moves down to fill the view slightly
  const scaleImage = useTransform(scrollYProgress, [0, 0.8], [1, 1.15]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 100]);

  // iPad comes in from the side
  const xIpad = useTransform(scrollYProgress, [0, 0.5], [0, -80]);
  const yIpad = useTransform(scrollYProgress, [0, 0.5], [0, 40]);

  return (
    <div ref={containerRef} className="relative h-[250vh] bg-black text-white pt-[96px] overflow-hidden">
      <div className="sticky top-[96px] h-[calc(100vh-96px)] flex flex-col items-center overflow-hidden">
        
        {/* Header Text */}
        <motion.div 
          style={{ y: yText, opacity: opacityText }}
          className="text-center z-10 pt-16 flex-none px-4"
        >
          <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-2xl flex items-center justify-center p-3 shadow-[0_0_40px_rgba(139,92,246,0.3)]">
            {/* Fallback SVG for FCP icon */}
            <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8">
               <path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm2 2h8v2H8V8zm0 4h8v2H8v-2z" />
            </svg>
          </div>
          <h1 className="text-[28px] font-semibold mb-1">Final Cut Pro</h1>
          <h2 className="text-[64px] md:text-[96px] leading-[1.05] font-semibold tracking-tight text-gradient">
            Reel intelligence.
          </h2>
          <p className="mt-4 text-xl md:text-2xl text-[#86868b] max-w-2xl mx-auto font-medium">
            Final Cut Pro makes it easy to create polished, pro-quality videos across Mac and iPad. It’s packed with powerful intelligence features, helping you turn every frame into something unforgettable.
          </p>
        </motion.div>

        {/* Hero Image / Video composition */}
        <motion.div 
          style={{ scale: scaleImage, y: yImage }}
          className="relative w-full max-w-5xl mt-12 mx-auto flex-1 flex justify-center items-end z-0"
        >
          {/* Main Mac Display */}
          <div className="relative w-full max-w-[800px] aspect-[16/10] bg-[#1a1a1c] border-[12px] border-[#333] rounded-t-3xl overflow-hidden shadow-2xl z-0 transform translate-y-16">
             <img 
               src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop" 
               alt="Video Editing Hero"
               className="w-full h-full object-cover opacity-90"
             />
             <div className="absolute inset-x-0 bottom-0 h-1/3 bg-black/80 backdrop-blur-md border-t border-white/10 flex flex-col p-4 gap-3">
                 {/* Fake Timeline */}
                 <div className="h-6 w-full flex gap-2">
                    <div className="w-1/4 h-full bg-blue-500/50 rounded"></div>
                    <div className="w-1/2 h-full bg-purple-500/50 rounded"></div>
                 </div>
                 <div className="h-8 w-full bg-gradient-to-r from-blue-600 to-purple-600 rounded opacity-80"></div>
                 <div className="flex gap-2 h-4 w-full opacity-40">
                   <div className="w-1/6 bg-white rounded"></div>
                   <div className="w-1/3 bg-white rounded"></div>
                 </div>
             </div>
          </div>

          {/* Connected iPad overlay */}
          <motion.div 
            style={{ x: xIpad, y: yIpad }}
            className="absolute -left-12 bottom-24 w-[350px] aspect-[4/3] bg-black border-8 border-[#444] rounded-2xl overflow-hidden shadow-2xl z-20"
          >
             <img 
               src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop" 
               alt="iPad Video Editing"
               className="w-full h-full object-cover opacity-90"
             />
             {/* iPad Timeline */}
             <div className="absolute inset-x-0 bottom-0 h-[40%] bg-[#1c1c1e]/90 backdrop-blur-md border-t border-white/10 p-2 flex flex-col justify-end gap-2">
                <div className="h-4 w-full bg-green-500/50 rounded"></div>
                <div className="flex gap-1 h-8 w-full">
                  <div className="w-1/3 bg-blue-500/80 rounded"></div>
                  <div className="w-2/3 bg-blue-400/80 rounded"></div>
                </div>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
