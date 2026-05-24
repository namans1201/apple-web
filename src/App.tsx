import { GlobalNav } from './components/GlobalNav';
import { LocalNav } from './components/LocalNav';
import { Hero } from './components/Hero';
import { CreatorBanner } from './components/CreatorBanner';
import { HighlightsGallery } from './components/HighlightsGallery';
import { VideoEditing } from './components/VideoEditing';
import { VisualSearchTabs } from './components/VisualSearchTabs';
import { Intelligence } from './components/Intelligence';
import { TransitionsGrid } from './components/TransitionsGrid';
import { SoundEditing } from './components/SoundEditing';
import { Workflows } from './components/Workflows';
import { IPadFeatures } from './components/IPadFeatures';
import { CTABanner } from './components/CTABanner';
import { FAQAccordion } from './components/FAQAccordion';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black font-sans">
      <GlobalNav />
      <LocalNav />
      <main>
        <Hero />
        <CreatorBanner />
        <HighlightsGallery />
        <VideoEditing />
        <VisualSearchTabs />
        <Intelligence />
        <TransitionsGrid />
        <SoundEditing />
        <Workflows />
        <IPadFeatures />
        <CTABanner />
        <FAQAccordion />
      </main>
      <Footer />
    </div>
  );
}

export default App;
