import { BentoTabs, type TabItem } from "./BentoTabs";

const tabs: TabItem[] = [
  {
    id: "visual-search",
    label: "Visual Search",
    description: "Search visual moments. With Visual Search, locating clips is effortless. Just type what you're looking for and it pinpoints objects and actions in seconds.",
    media: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1600&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)"
  },
  {
    id: "transcript-search",
    label: "Transcript Search",
    description: "Find exactly what they said, exactly when they said it. Search across all your clips by spoken word.",
    media: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1600&auto=format&fit=crop&q=80",
    gradient: "linear-gradient(135deg, #141e30 0%, #243b55 100%)"
  }
];

export function VisualSearchTabs() {
  return (
    <BentoTabs 
      title="Find any shot in a snap."
      tabs={tabs}
    />
  );
}
