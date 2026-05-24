import { StickyScrollSection, type ScrollItem } from "./StickyScrollSection";

const items: ScrollItem[] = [
  {
    id: "optimise-files",
    title: "Optimise files.",
    description: "Transcode video to Apple ProRes for better performance while editing, faster render times and enhanced colour quality for compositing.",
    media: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)"
  },
  {
    id: "share-quality",
    title: "Share in high quality.",
    description: "Export your completed project as a professional‑quality file that can be used for the final stages of post‑production or broadcast and distribution.",
    media: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0d1117 0%, #1f2937 100%)"
  },
  {
    id: "batch-export",
    title: "Batch export.",
    description: "Export multiple projects, clips or clip ranges simultaneously for different destinations, such as mobile devices or social media.",
    media: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0f0f0f 0%, #232526 50%, #414345 100%)"
  }
];

export function Workflows() {
  return (
    <StickyScrollSection 
      headerTitle="Workflows"
      headerSubtitle="Fast. Forward."
      headerDescription="Thanks to advanced workflows, your process goes faster with less effort. From high‑performance editing to powerful export options, projects move smoothly all the way to delivery."
      items={items}
    />
  );
}
