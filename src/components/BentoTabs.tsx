import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface TabItem {
  id: string;
  label: string;
  media: string;
  description: string;
}

interface Props {
  title: string;
  tabs: TabItem[];
}

export function BentoTabs({ title, tabs }: Props) {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <section className="bg-black text-white py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[40px] lg:text-[56px] font-semibold tracking-tight text-center mb-16">{title}</h2>
        
        {/* Tab Buttons */}
        <div className="flex justify-center flex-wrap gap-4 mb-16">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-full text-lg font-medium transition-colors duration-300 ${
                activeTab.id === tab.id 
                ? "bg-white text-black" 
                : "bg-[#1d1d1f] text-apple-text-gray hover:bg-[#2d2d2f] hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Media Window */}
        <div className="relative w-full aspect-video max-w-5xl mx-auto rounded-3xl overflow-hidden bg-[#1d1d1f] shadow-2xl border border-white/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <img src={activeTab.media} alt={activeTab.label} className="w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-2xl font-medium tracking-wide">{activeTab.description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
