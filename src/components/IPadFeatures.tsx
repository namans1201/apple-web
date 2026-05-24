import { StickyScrollSection, type ScrollItem } from "./StickyScrollSection";

const items: ScrollItem[] = [
  {
    id: "live-multicam",
    title: "Live Multicam.",
    description: "Connect up to four iPhone or iPad devices, control their settings remotely and automatically sync all your footage. Easily record music videos, podcasts and interviews.",
    media: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0d1117 0%, #1a1a2e 50%, #302b63 100%)"
  },
  {
    id: "touch-first",
    title: "Touch‑first interface.",
    description: "Navigate complex timelines with the tap of a finger and edit video right on set.",
    media: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #141e30 0%, #243b55 100%)"
  },
  {
    id: "apple-pencil",
    title: "Apple Pencil support.",
    description: "Draw directly on top of video footage with Live Drawing, create custom titles, and make precision edits using hover.",
    media: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)"
  }
];

export function IPadFeatures() {
  return (
    <StickyScrollSection 
      headerTitle="iPad"
      headerSubtitle="Your studio. To go."
      headerDescription="Final Cut Pro brings powerful video editing to iPad, combining pro features with the freedom of a touch‑first experience."
      items={items}
      reverse={true}
    />
  );
}
