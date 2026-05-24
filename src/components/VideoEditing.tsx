import { StickyScrollSection, type ScrollItem } from "./StickyScrollSection";

const items: ScrollItem[] = [
  {
    id: "magnetic-timeline",
    title: "Magnetic Timeline for fast, flexible editing.",
    description: "Experiment with different edits and story ideas by moving and trimming clips, all while keeping everything in sync.",
    media: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)"
  },
  {
    id: "magnetic-mask",
    title: "Isolate with Magnetic Mask.",
    description: "Separate people and objects from the background without a green screen or complicated rotoscoping.",
    media: "https://images.unsplash.com/photo-1574717024653-61fd2cf6d44d?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)"
  },
  {
    id: "captions",
    title: "Automatic captions.",
    description: "By analysing spoken audio, Final Cut Pro creates captions with lightning‑fast, accurate results.",
    media: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0d1117 0%, #161b22 50%, #21262d 100%)"
  }
];

export function VideoEditing() {
  return (
    <StickyScrollSection 
      headerTitle="Video Editing"
      headerSubtitle="Storytelling, simplified."
      headerDescription="Whether you're new to editing or a seasoned pro, Final Cut Pro makes it easy to move and trim clips, isolate without a green screen, and create captions."
      items={items}
    />
  );
}
