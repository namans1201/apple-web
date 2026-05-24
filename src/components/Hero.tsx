import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax and fade transforms for hero elements
  const yText = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacityText = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  
  // The Mac scales up and moves down to fill the view slightly
  const scaleImage = useTransform(scrollYProgress, [0, 0.6], [0.85, 1.1]);
  const yImage = useTransform(scrollYProgress, [0, 1], [60, -40]);
  const opacityImage = useTransform(scrollYProgress, [0.7, 1], [1, 0]);

  // iPad comes in from the side
  const xIpad = useTransform(scrollYProgress, [0.1, 0.5], [120, 0]);
  const opacityIpad = useTransform(scrollYProgress, [0.1, 0.35], [0, 1]);

  // Staggered entrance animation
  const enterVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.15 * i,
        duration: 0.9,
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
      },
    }),
  };

  return (
    <div ref={containerRef} className="relative h-[220vh] bg-black text-white pt-[96px] overflow-hidden">
      <div className="sticky top-[96px] h-[calc(100vh-96px)] flex flex-col items-center overflow-hidden">
        
        {/* Header Text */}
        <motion.div 
          style={{ y: yText, opacity: opacityText }}
          className="text-center z-10 pt-12 flex-none px-4"
        >
          {/* Final Cut Pro Icon */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={enterVariants}
            className="w-[72px] h-[72px] mx-auto mb-5 rounded-[18px] overflow-hidden shadow-[0_0_50px_rgba(139,92,246,0.4)]"
          >
            <div className="w-full h-full bg-gradient-to-br from-[#9b59b6] via-[#8e44ad] to-[#6c3483] flex items-center justify-center">
              <svg viewBox="0 0 32 32" fill="none" className="w-10 h-10">
                <path d="M8 6h4v4H8V6zm0 8h4v12H8V14zm8-8h4v4h-4V6zm0 8h4v12h-4V14zm8-8h4v4h-4V6zm0 8h4v12h-4V14z" fill="white" opacity="0.9"/>
                <rect x="6" y="24" width="20" height="3" rx="1.5" fill="white" opacity="0.6"/>
              </svg>
            </div>
          </motion.div>
          
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={enterVariants}
            className="text-[28px] font-semibold mb-2 tracking-tight"
          >
            Final Cut Pro
          </motion.h1>
          
          <motion.h2
            custom={2}
            initial="hidden"
            animate="visible"
            variants={enterVariants}
            className="text-[56px] md:text-[96px] leading-[1.05] font-semibold tracking-[-0.015em] text-gradient"
          >
            Reel intelligence.
          </motion.h2>
          
          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={enterVariants}
            className="mt-5 text-lg md:text-[21px] text-[#86868b] max-w-[680px] mx-auto font-medium leading-[1.38]"
          >
            Final Cut Pro makes it easy to create polished, pro‑quality videos across Mac and iPad. It's packed with powerful intelligence features, helping you turn every frame into something unforgettable.
          </motion.p>
        </motion.div>

        {/* Hero Image / Video composition */}
        <motion.div 
          style={{ scale: scaleImage, y: yImage, opacity: opacityImage }}
          className="relative w-full max-w-[980px] mt-8 mx-auto flex-1 flex justify-center items-start z-0 px-4"
        >
          {/* Main Mac Display */}
          <div className="relative w-full max-w-[800px]">
            {/* Screen bezel */}
            <div className="relative bg-[#0a0a0a] border-[8px] border-[#2a2a2c] rounded-t-2xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)]">
              <div className="aspect-[16/10] relative overflow-hidden">
                {/* Camera notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-2 bg-[#2a2a2c] rounded-b-full z-20" />
                {/* Screen content - video editing UI mockup */}
                <div className="absolute inset-0 bg-[#1a1a1c]">
                  {/* Preview area */}
                  <div className="absolute top-0 left-0 right-[30%] bottom-[35%] bg-gradient-to-br from-[#2c1a3d] via-[#1a1a2e] to-[#16213e] overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-[70%] h-[80%] rounded-lg overflow-hidden bg-gradient-to-tr from-[#e74c3c]/30 via-[#9b59b6]/30 to-[#3498db]/30 backdrop-blur" />
                    </div>
                  </div>
                  {/* Inspector panel */}
                  <div className="absolute top-0 right-0 w-[30%] bottom-[35%] bg-[#1e1e20] border-l border-white/5 p-2">
                    <div className="space-y-2">
                      <div className="h-3 bg-white/10 rounded w-2/3" />
                      <div className="h-2 bg-white/5 rounded w-full" />
                      <div className="h-2 bg-white/5 rounded w-4/5" />
                      <div className="h-8 bg-[#2a2a2e] rounded mt-3" />
                      <div className="h-8 bg-[#2a2a2e] rounded" />
                    </div>
                  </div>
                  {/* Timeline area */}
                  <div className="absolute bottom-0 left-0 right-0 h-[35%] bg-[#111113] border-t border-white/5 p-2">
                    <div className="flex gap-1 h-full">
                      <div className="flex-1 space-y-1">
                        <div className="h-[30%] flex gap-[2px]">
                          <div className="flex-1 bg-blue-500/60 rounded-sm" />
                          <div className="flex-[2] bg-blue-400/60 rounded-sm" />
                          <div className="flex-1 bg-blue-600/60 rounded-sm" />
                        </div>
                        <div className="h-[25%] flex gap-[2px]">
                          <div className="flex-[2] bg-purple-500/50 rounded-sm" />
                          <div className="flex-1 bg-purple-400/50 rounded-sm" />
                        </div>
                        <div className="h-[20%] flex gap-[2px]">
                          <div className="flex-1 bg-green-500/40 rounded-sm" />
                          <div className="flex-[3] bg-green-400/40 rounded-sm" />
                        </div>
                        <div className="h-[15%] bg-gradient-to-r from-emerald-500/30 to-emerald-400/30 rounded-sm" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Stand chin */}
            <div className="mx-auto w-[35%] h-3 bg-gradient-to-b from-[#2a2a2c] to-[#1a1a1c] rounded-b" />
            <div className="mx-auto w-[22%] h-1 bg-[#2a2a2c]/50 rounded-b-lg" />
          </div>

          {/* Connected iPad overlay */}
          <motion.div 
            style={{ x: xIpad, opacity: opacityIpad }}
            className="absolute -right-4 bottom-8 w-[280px] md:w-[320px]"
          >
            <div className="bg-[#0a0a0a] border-[6px] border-[#333] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
              <div className="aspect-[4/3] relative overflow-hidden bg-[#1a1a1c]">
                {/* Camera dot */}
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#333]" />
                {/* iPad video editing content */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] to-[#16213e]">
                  <div className="absolute top-[10%] left-[10%] right-[10%] bottom-[40%] bg-gradient-to-tr from-[#e74c3c]/20 to-[#3498db]/20 rounded-lg" />
                  <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-[#111113] border-t border-white/10 p-1.5">
                    <div className="space-y-[3px] h-full">
                      <div className="h-[35%] flex gap-[2px]">
                        <div className="flex-1 bg-blue-500/50 rounded-sm" />
                        <div className="flex-[2] bg-blue-400/50 rounded-sm" />
                      </div>
                      <div className="h-[25%] flex gap-[2px]">
                        <div className="flex-[2] bg-green-500/40 rounded-sm" />
                        <div className="flex-1 bg-green-400/40 rounded-sm" />
                      </div>
                      <div className="h-[20%] bg-purple-500/30 rounded-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
