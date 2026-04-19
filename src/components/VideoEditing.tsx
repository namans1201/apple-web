import { StickyScrollSection, type ScrollItem } from "./StickyScrollSection";

const items: ScrollItem[] = [
  {
    id: "magnetic-timeline",
    title: "Magnetic Timeline for fast, flexible editing.",
    description: "Experiment with different edits and story ideas by moving and trimming clips, all while keeping everything in sync.",
    media: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "magnetic-mask",
    title: "Isolate with Magnetic Mask.",
    description: "Separate people and objects from the background without a green screen or complicated rotoscoping.",
    media: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "captions",
    title: "Automatic captions.",
    description: "By analysing spoken audio, Final Cut Pro creates captions with lightning-fast, accurate results.",
    media: "https://images.unsplash.com/photo-1510515152864-42938af573df?q=80&w=1600&auto=format&fit=crop"
  }
];

export function VideoEditing() {
  return (
    <StickyScrollSection 
      headerTitle="Video Editing"
      headerSubtitle="Storytelling, simplified."
      headerDescription="Whether you’re new to editing or a seasoned pro, Final Cut Pro makes it easy to move and trim clips, isolate without a green screen, and create captions. With smart, intuitive tools that smooth your workflow, video editing has never been this effortless."
      items={items}
    />
  );
}
