import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const features = [
  {
    title: "Intelligence",
    subtitle: "Scene smarts.",
    description: "Edit with AI features that build on Apple Intelligence. Final Cut Pro transforms video creation, from streamlining complex tasks to enhancing visuals.",
    gradient: "radial-gradient(ellipse at 30% 50%, #4a1a6b 0%, #1a1a2e 60%, #0a0a0f 100%)"
  },
  {
    title: "Video Editing",
    subtitle: "Storytelling, simplified.",
    description: "Whether you're new to editing or a seasoned pro, Final Cut Pro makes it easy to move and trim clips, isolate without a green screen, and create captions.",
    gradient: "radial-gradient(ellipse at 70% 50%, #1e3a5f 0%, #0d1b2a 60%, #0a0a0f 100%)"
  },
  {
    title: "Sound Editing",
    subtitle: "Easier audio? That tracks.",
    description: "Get your audio sounding just right. With sound editing tools for cleaning up dialogue, customising soundtracks and adding pro‑level effects.",
    gradient: "radial-gradient(ellipse at 50% 70%, #2d1f3d 0%, #1a1a2e 60%, #0a0a0f 100%)"
  }
];

export function Intelligence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${((features.length - 1) / features.length) * 100}%`]);

  // Progress indicator
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="h-[300vh] bg-black text-white relative">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Section intro */}
        <div ref={titleRef} className="absolute top-8 left-0 right-0 z-10 px-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isTitleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm text-apple-text-gray font-medium tracking-wide text-center"
          >
            Explore the features
          </motion.p>
        </div>

        <motion.div style={{ x, width: `${features.length * 100}vw` }} className="flex h-full">
          {features.map((feature, i) => (
            <div 
              key={i} 
              className="w-screen h-full flex items-center justify-center p-8 lg:p-20 relative"
              style={{ background: feature.gradient }}
            >
              <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
                <div className="flex-1 space-y-6">
                  <p className="text-lg font-semibold text-apple-text-gray tracking-wide">{feature.title}</p>
                  <h4 className="text-[42px] lg:text-[64px] font-semibold leading-[1.08] tracking-[-0.015em]">
                    {feature.subtitle}
                  </h4>
                  <p className="text-lg lg:text-[21px] text-[#86868b] max-w-xl font-medium leading-[1.38]">
                    {feature.description}
                  </p>
                  <button className="mt-4 text-apple-link text-lg font-medium hover:underline cursor-pointer">
                    Learn more &gt;
                  </button>
                </div>
                <div className="flex-1 w-full flex justify-center">
                  <div className="relative w-full max-w-lg aspect-[4/3] rounded-3xl overflow-hidden border border-white/[0.08] shadow-[0_30px_80px_rgba(0,0,0,0.5)] bg-[#1d1d1f]">
                    {/* CSS-rendered UI mockup */}
                    <div className="absolute inset-0 p-3">
                      <div className="w-full h-[55%] bg-gradient-to-br from-white/5 to-white/[0.02] rounded-xl mb-2 flex items-center justify-center">
                        <div className="w-[60%] h-[70%] rounded-lg bg-white/5 backdrop-blur" />
                      </div>
                      <div className="w-full h-[38%] bg-[#111113] rounded-xl p-2">
                        <div className="flex gap-1 h-full">
                          <div className="flex-1 space-y-1">
                            <div className="h-[40%] flex gap-[2px]">
                              <div className="flex-1 bg-blue-500/50 rounded-sm" />
                              <div className="flex-[2] bg-blue-400/40 rounded-sm" />
                            </div>
                            <div className="h-[30%] flex gap-[2px]">
                              <div className="flex-[2] bg-purple-500/40 rounded-sm" />
                              <div className="flex-1 bg-purple-400/30 rounded-sm" />
                            </div>
                            <div className="h-[20%] bg-green-500/30 rounded-sm" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Progress bar */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 h-1 bg-white/10 rounded-full overflow-hidden z-20">
          <motion.div
            style={{ width: progressWidth }}
            className="h-full bg-white/60 rounded-full"
          />
        </div>

        {/* Dot indicators */}
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {features.map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-white/30" />
          ))}
        </div>
      </div>
    </section>
  );
}
