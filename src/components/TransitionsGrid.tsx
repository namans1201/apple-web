import { StickyScrollSection, type ScrollItem } from "./StickyScrollSection";

const items: ScrollItem[] = [
  {
    id: "graphics-transitions",
    title: "Graphics and transitions.",
    description: "Tap into an extensive library of dynamic video content options, designed for flexibility and customisation.",
    media: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)"
  },
  {
    id: "dynamic-titles",
    title: "Dynamic titles.",
    description: "Customise themed titles, lower thirds and bumpers to enhance your project.",
    media: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #2c3e50 0%, #3498db 100%)"
  },
  {
    id: "powerful-effects",
    title: "Powerful effects.",
    description: "Create amazing visuals just by dragging and dropping. Expand options with thousands of third‑party tools.",
    media: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)"
  },
  {
    id: "colour-grading",
    title: "Perfect your colour grading.",
    description: "Professional tools like colour curves, hue/saturation curves, a colour inspector with colour wheels and LUTs.",
    media: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #e74c3c20 50%, #1a1a2e 100%)"
  }
];

export function TransitionsGrid() {
  return (
    <StickyScrollSection 
      headerTitle="Titles, Transitions and Effects"
      headerSubtitle="Show‑stealing graphics."
      headerDescription="Elevate your visuals with drag‑and‑drop effects, pro‑level colour grading and a wide range of customisable content designed for social media."
      items={items}
      reverse={true}
    />
  );
}
