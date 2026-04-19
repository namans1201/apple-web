import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const features = [
  {
    title: "Intelligence",
    subtitle: "Scene smarts.",
    description: "Edit with AI features that build on Apple Intelligence. Final Cut Pro transforms video creation, from streamlining complex tasks to enhancing visuals.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf6d44d?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Video Editing",
    subtitle: "Storytelling, simplified.",
    description: "Whether you’re new to editing or a seasoned pro, Final Cut Pro makes it easy to move and trim clips, isolate without a green screen, and create captions.",
    image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Sound Editing",
    subtitle: "Easier audio? That tracks.",
    description: "Get your audio sounding just right. With sound editing tools for cleaning up dialogue, customising soundtracks and adding pro-level effects.",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2670&auto=format&fit=crop"
  }
];

export function Intelligence() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Create a horizontal scroll effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"]);

  return (
    <section ref={containerRef} className="h-[400vh] bg-black text-white relative">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <motion.div style={{ x }} className="flex h-full w-[300vw]">
          {features.map((feature, i) => (
            <div key={i} className="w-screen h-full flex items-center justify-center p-8 lg:p-24 pt-24">
              <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
                <div className="flex-1 space-y-8">
                  <h3 className="text-2xl font-semibold text-apple-text-gray tracking-wide">{feature.title}</h3>
                  <h4 className="text-5xl lg:text-[72px] font-semibold leading-[1.1] tracking-tight">
                    {feature.subtitle}
                  </h4>
                  <p className="text-xl lg:text-[28px] text-[#86868b] max-w-2xl font-medium leading-[1.3] pt-4">
                    {feature.description}
                  </p>
                </div>
                <div className="flex-1 w-full flex justify-center">
                  <div className="relative w-full max-w-2xl aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
                     <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
