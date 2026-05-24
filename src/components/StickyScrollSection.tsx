import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useInView } from "framer-motion";
import { FadeInOnScroll } from "./FadeInOnScroll";

export interface ScrollItem {
  id: string;
  title: string;
  description: string;
  media: string; // URL or gradient spec
  gradient?: string; // CSS gradient fallback
}

interface Props {
  headerTitle: string;
  headerSubtitle: string;
  headerDescription: string;
  items: ScrollItem[];
  reverse?: boolean;
}

export function StickyScrollSection({ headerTitle, headerSubtitle, headerDescription, items, reverse = false }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const rawProgress = latest * items.length;
    const index = Math.min(
      items.length - 1,
      Math.max(0, Math.floor(rawProgress + 0.15))
    );
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  });

  return (
    <section className="bg-black text-white py-24 px-4" ref={containerRef}>
      {/* Section Header with scroll-triggered animation */}
      <div ref={headerRef} className="max-w-[980px] mx-auto mb-24 text-center lg:text-left">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-xl font-semibold text-apple-text-gray mb-4 tracking-wide"
        >
          {headerTitle}
        </motion.p>
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-[48px] lg:text-[80px] font-semibold leading-[1.05] tracking-[-0.015em]"
        >
          {headerSubtitle}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-6 text-lg lg:text-[21px] leading-[1.38] text-apple-text-gray font-medium lg:max-w-3xl"
        >
          {headerDescription}
        </motion.p>
      </div>

      <div className={`max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 relative ${reverse ? 'lg:flex-row-reverse' : ''}`}>
        
        {/* Scrolling Text blocks */}
        <div className="flex-1 space-y-[45vh] pt-[10vh] pb-[35vh]">
          {items.map((item, idx) => (
            <FadeInOnScroll key={item.id} delay={0.05}>
              <div className={`transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                activeIndex === idx 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-20 translate-y-2"
              }`}>
                <h4 className="text-[28px] lg:text-[32px] font-semibold mb-4 tracking-tight leading-tight">{item.title}</h4>
                <p className="text-[17px] lg:text-[19px] text-[#86868b] font-medium leading-[1.47] max-w-md">
                  {item.description}
                </p>
              </div>
            </FadeInOnScroll>
          ))}
        </div>

        {/* Sticky Media container */}
        <div className="flex-1 relative hidden lg:flex items-start justify-center">
          <div className="sticky top-[140px] w-full max-w-[560px] aspect-[4/3] rounded-[2rem] overflow-hidden border border-white/[0.08] shadow-[0_20px_80px_rgba(0,0,0,0.5)] bg-[#1d1d1f]">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className={`absolute inset-0 transition-all duration-[1200ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                  activeIndex === idx 
                    ? "opacity-100 z-10 scale-100" 
                    : "opacity-0 z-0 scale-[1.03]"
                }`}
              >
                {item.gradient ? (
                  <div className="w-full h-full" style={{ background: item.gradient }} />
                ) : (
                  <img 
                    src={item.media} 
                    alt={item.title} 
                    className="w-full h-full object-cover" 
                    loading="lazy"
                    onError={(e) => {
                      // Fallback to a gradient if image fails
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.style.background = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)';
                    }}
                  />
                )}
              </div>
            ))}
            {/* Progress dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {items.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    activeIndex === idx 
                      ? "bg-white w-6" 
                      : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile media (shown inline on mobile) */}
        <div className="lg:hidden w-full">
          <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#1d1d1f]">
            {items[activeIndex]?.gradient ? (
              <div className="w-full h-full" style={{ background: items[activeIndex].gradient }} />
            ) : (
              <img 
                src={items[activeIndex]?.media} 
                alt={items[activeIndex]?.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
