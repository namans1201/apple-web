export function CreatorBanner() {
  return (
    <section className="bg-black py-32 px-4 border-b border-[#424245]">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 bg-gradient-to-r from-[#1c1c1e] to-[#000] p-12 rounded-[3rem] border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
        <div className="flex-1">
          <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight text-white mb-6">
            Apple Creator Studio<br/>A suite deal for any creator.
          </h2>
          <p className="text-xl text-apple-text-gray font-medium mb-8">
            Final Cut Pro is part of Apple Creator Studio, the essential collection of creative apps that includes Logic Pro, Pixelmator Pro and more.
          </p>
          <div className="flex gap-4">
            <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:scale-105 transition-transform cursor-pointer">
              Try it free
            </button>
            <button className="text-white font-medium hover:underline cursor-pointer">
              Learn more {'>'}
            </button>
          </div>
        </div>
        <div className="flex-1 w-full">
          <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop" alt="Apple Apps" className="w-full h-auto rounded-xl shadow-2xl mix-blend-screen opacity-80" />
        </div>
      </div>
    </section>
  );
}
