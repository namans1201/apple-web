import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

export interface ScrollItem {
  id: string;
  title: string;
  description: string;
  media: string;
}

interface Props {
  headerTitle: string;
  headerSubtitle: string;
  headerDescription: string;
  items: ScrollItem[];
  reverse?: boolean; // If true, sticky media on left
}

export function StickyScrollSection({ headerTitle, headerSubtitle, headerDescription, items, reverse = false }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Map scroll progress (0-1) to the item index
    const rawProgress = latest * items.length;
    // adding a slight offset so it switches logically when scrolling down
    const index = Math.min(
      items.length - 1,
      Math.max(0, Math.floor(rawProgress + 0.1))
    );
    if(index !== activeIndex) {
      setActiveIndex(index);
    }
  });

  return (
    <section className="bg-black text-white pt-48 pb-32 px-4" ref={containerRef}>
      <div className="max-w-5xl mx-auto mb-32 text-center lg:text-left pt-16">
        <h2 className="text-2xl font-semibold text-apple-text-gray mb-4 tracking-wide">{headerTitle}</h2>
        <h3 className="text-[54px] lg:text-[80px] font-semibold leading-[1.05] tracking-tight">{headerSubtitle}</h3>
        <p className="mt-8 text-xl lg:text-[28px] leading-[1.4] text-apple-text-gray font-medium lg:max-w-4xl">{headerDescription}</p>
      </div>

      <div className={`max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 relative ${reverse ? 'lg:flex-row-reverse' : ''}`}>
        
        {/* Scrolling Text blocks */}
        <div className="flex-1 space-y-[40vh] pb-[40vh]">
          {items.map((item, idx) => (
            <div key={item.id} className={`transition-opacity duration-700 ease-in-out ${activeIndex === idx ? "opacity-100" : "opacity-30"}`}>
              <h4 className="text-[32px] font-semibold mb-6 tracking-tight">{item.title}</h4>
              <p className="text-[21px] text-[#86868b] font-medium leading-[1.3] max-w-lg">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Sticky Media container */}
        <div className="flex-1 relative flex items-start justify-center">
            <div className="sticky top-32 w-full max-w-[600px] aspect-[4/3] rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)] bg-[#1d1d1f]">
            {items.map((item, idx) => (
                <div
                key={item.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${activeIndex === idx ? "opacity-100 z-10 scale-100 grayscale-0" : "opacity-0 z-0 scale-105 grayscale"}`}
                >
                <img src={item.media} alt={item.title} className="w-full h-full object-cover" />
                </div>
            ))}
            </div>
        </div>
      </div>
    </section>
  );
}
