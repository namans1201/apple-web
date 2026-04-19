import { StickyScrollSection, type ScrollItem } from "./StickyScrollSection";

const items: ScrollItem[] = [
  {
    id: "graphics-transitions",
    title: "Graphics and transitions.",
    description: "Tap into an extensive library of dynamic video content options, designed for flexibility and customisation.",
    media: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "dynamic-titles",
    title: "Dynamic titles.",
    description: "Customise themed titles, lower thirds and bumpers to enhance your project.",
    media: "https://images.unsplash.com/photo-1574717024653-61fd2cf6d44d?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "powerful-effects",
    title: "Powerful effects.",
    description: "Create amazing visuals just by dragging and dropping. Expand options with thousands of third-party tools.",
    media: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "colour-grading",
    title: "Perfect your colour grading.",
    description: "Professional tools like colour curves, hue/saturation curves, a colour inspector with colour wheels and LUTs.",
    media: "https://images.unsplash.com/photo-1510515152864-42938af573df?q=80&w=1600&auto=format&fit=crop"
  }
];

export function TransitionsGrid() {
  return (
    <StickyScrollSection 
      headerTitle="Titles, Transitions and Effects"
      headerSubtitle="Show-stealing graphics."
      headerDescription="Elevate your visuals with drag-and-drop effects, pro-level colour grading and a wide range of customisable content designed for social media."
      items={items}
      reverse={true}
    />
  );
}
