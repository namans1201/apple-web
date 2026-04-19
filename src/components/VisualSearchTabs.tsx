import { BentoTabs, type TabItem } from "./BentoTabs";

const tabs: TabItem[] = [
  {
    id: "visual-search",
    label: "Visual Search",
    description: "Search visual moments. With Visual Search, locating clips is effortless. Just type what you’re looking for and it pinpoints objects and actions in seconds.",
    media: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "transcript-search",
    label: "Transcript Search",
    description: "Find exactly what they said, exactly when they said it.",
    media: "https://images.unsplash.com/photo-1510515152864-42938af573df?q=80&w=2670&auto=format&fit=crop"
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
