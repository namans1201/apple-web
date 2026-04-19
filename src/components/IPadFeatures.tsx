import { StickyScrollSection, type ScrollItem } from "./StickyScrollSection";

const items: ScrollItem[] = [
  {
    id: "live-multicam",
    title: "Live Multicam",
    description: "Connect up to four iPhone or iPad devices, control their settings remotely and automatically sync all your footage. Easily record music videos, podcasts and interviews.",
    media: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "touch-first",
    title: "Touch-first interface",
    description: "Navigate complex timelines with the tap of a finger and edit video right on set.",
    media: "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "apple-pencil",
    title: "Apple Pencil support",
    description: "Draw directly on top of video footage with Live Drawing, create custom titles, and make precision edits using hover in Final Cut Pro.",
    media: "https://images.unsplash.com/photo-1510515152864-42938af573df?q=80&w=1600&auto=format&fit=crop"
  }
];

export function IPadFeatures() {
  return (
    <StickyScrollSection 
      headerTitle="iPad"
      headerSubtitle="Your studio. To go."
      headerDescription="Final Cut Pro brings powerful video editing to iPad, combining pro features with the freedom of a touch-first experience. Turning inspiration into creation is just a tap away."
      items={items}
      reverse={true}
    />
  );
}
