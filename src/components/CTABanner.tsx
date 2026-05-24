import { FadeInOnScroll } from "./FadeInOnScroll";

export function CTABanner() {
  return (
    <section className="bg-black text-white py-24 px-4">
      <FadeInOnScroll>
        <div className="max-w-[680px] mx-auto text-center">
          <h2 className="text-[40px] lg:text-[56px] font-semibold tracking-[-0.015em] leading-tight mb-6">
            Try Final Cut Pro free for 30 days.
          </h2>
          <p className="text-lg text-[#86868b] font-medium mb-8 leading-[1.47]">
            Experience pro video editing on Mac and iPad. No commitment required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-white text-black px-7 py-3 rounded-full text-[17px] font-semibold hover:bg-[#f5f5f7] active:scale-[0.98] transition-all cursor-pointer shadow-lg">
              Try it free
            </button>
            <button className="text-apple-link text-[17px] font-medium hover:underline cursor-pointer">
              Learn more &gt;
            </button>
          </div>
        </div>
      </FadeInOnScroll>
    </section>
  );
}
