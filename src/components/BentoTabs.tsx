import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeInOnScroll } from "./FadeInOnScroll";

export interface TabItem {
  id: string;
  label: string;
  media: string;
  description: string;
  gradient: string;
}

interface Props {
  title: string;
  tabs: TabItem[];
}

export function BentoTabs({ title, tabs }: Props) {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <section className="bg-black text-white py-24 px-4">
      <div className="max-w-[980px] mx-auto">
        <FadeInOnScroll>
          <h2 className="text-[40px] lg:text-[56px] font-semibold tracking-[-0.015em] text-center mb-12">{title}</h2>
        </FadeInOnScroll>
        
        {/* Tab Buttons — pill selector */}
        <FadeInOnScroll delay={0.15}>
          <div className="flex justify-center flex-wrap gap-3 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab)}
                className={`relative px-5 py-2.5 rounded-full text-[15px] font-medium transition-all duration-300 cursor-pointer ${
                  activeTab.id === tab.id 
                  ? "bg-white text-black shadow-lg" 
                  : "bg-[#1d1d1f] text-[#86868b] hover:bg-[#2d2d2f] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </FadeInOnScroll>

        {/* Media Window */}
        <FadeInOnScroll delay={0.25}>
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#1d1d1f] shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/[0.08]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0"
                style={{ background: activeTab.gradient }}
              >
                <img 
                  src={activeTab.media} 
                  alt={activeTab.label} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                {/* Description overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="text-lg lg:text-xl font-medium leading-snug max-w-2xl"
                  >
                    {activeTab.description}
                  </motion.p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
