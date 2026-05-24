import { StickyScrollSection, type ScrollItem } from "./StickyScrollSection";

const items: ScrollItem[] = [
  {
    id: "audio-tools",
    title: "Audio editing tools.",
    description: "Choose from a library of plug‑ins for audio compression, EQ and more adventurous effects. Or export to a pro audio app like Logic Pro for advanced audio mixing.",
    media: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 50%, #1a0a2e 100%)"
  },
  {
    id: "voice-isolation",
    title: "Voice Isolation.",
    description: "Eliminate background noise and improve clarity of speech so your edit sounds pristine.",
    media: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0f0c29 100%)"
  },
  {
    id: "ipad-sync",
    title: "Fit the music to the cut.",
    description: "Soundtracks dynamically adjust to fit the length of your project — expanding, shifting and staying in sync as a scene evolves.",
    media: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #141e30 0%, #243b55 100%)"
  }
];

export function SoundEditing() {
  return (
    <StickyScrollSection 
      headerTitle="Sound Editing"
      headerSubtitle="Easier audio? That tracks."
      headerDescription="It's easy to get your audio sounding just right. With sound editing tools for cleaning up dialogue, customising soundtracks and adding pro‑level effects."
      items={items}
      reverse={true}
    />
  );
}
