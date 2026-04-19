import { StickyScrollSection, type ScrollItem } from "./StickyScrollSection";

const items: ScrollItem[] = [
  {
    id: "audio-tools",
    title: "Audio editing tools.",
    description: "Choose from a library of plug-ins for audio compression, EQ and more adventurous effects. Or export to a pro audio app like Logic Pro for advanced audio mixing.",
    media: "https://images.unsplash.com/photo-1516280440504-63c6ea64e5df?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "voice-isolation",
    title: "Voice Isolation.",
    description: "Eliminate background noise and improve clarity of speech so your edit sounds pristine.",
    media: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "ipad-sync",
    title: "Fit the music to the cut with iPad.",
    description: "Soundtracks dynamically adjust to fit the length of your project — expanding, shifting and staying in sync as a scene evolves.",
    media: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1600&auto=format&fit=crop"
  }
];

export function SoundEditing() {
  return (
    <StickyScrollSection 
      headerTitle="Sound Editing"
      headerSubtitle="Easier audio? That tracks."
      headerDescription="It’s easy to get your audio sounding just right. With sound editing tools for cleaning up dialogue, customising soundtracks and adding pro-level effects, Final Cut Pro lets you shape your sound directly in the timeline."
      items={items}
      reverse={true}
    />
  );
}
