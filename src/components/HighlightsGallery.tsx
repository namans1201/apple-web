import { BentoTabs, type TabItem } from "./BentoTabs";

const tabs: TabItem[] = [
  {
    id: "video-creation",
    label: "Video Creation",
    description: "A complete video playground for editing, audio, motion graphics and colour grading.",
    media: "https://images.unsplash.com/photo-1574717024653-61fd2cf6d44d?w=1600&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #302b63 50%, #24243e 100%)"
  },
  {
    id: "video-editing",
    label: "Video Editing",
    description: "Move and trim clips with fluid, intuitive tools built for speed.",
    media: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=1600&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)"
  },
  {
    id: "ai-features",
    label: "AI Features",
    description: "Harness Neural Engine capabilities for fast tracking and captioning.",
    media: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=1600&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0d1117 0%, #21262d 50%, #30363d 100%)"
  },
  {
    id: "audio-editing",
    label: "Audio Editing",
    description: "Professional multi‑channel audio mixing right in the timeline.",
    media: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1600&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 100%)"
  }
];

export function HighlightsGallery() {
  return (
    <div className="border-t border-[#424245]">
      <BentoTabs 
        title="Get to know Final Cut Pro."
        tabs={tabs}
      />
    </div>
  );
}
