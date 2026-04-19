export function Footer() {
  return (
    <footer className="bg-[#f5f5f7] text-[#515154] text-xs pt-10 pb-16 font-sans">
      <div className="max-w-[1024px] mx-auto px-4 mt-8">
        <div className="border-b border-[#d2d2d7] pb-4 mb-4">
          <p className="mb-2">1. New subscribers only. Plan renews based on plan selected. Plan automatically renews until cancelled. Terms apply.</p>
          <p className="mb-2">2. Some features of Apple Creator Studio require an Apple Intelligence–capable device.</p>
          <p>Copyright © {new Date().getFullYear()} Apple Inc. All rights reserved.</p>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[#86868b] hover:[&_a]:text-[#1d1d1f]">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            <li><a href="#" className="transition-colors">Privacy Policy</a></li>
            <li className="hidden md:block">|</li>
            <li><a href="#" className="transition-colors">Terms of Use</a></li>
            <li className="hidden md:block">|</li>
            <li><a href="#" className="transition-colors">Sales Policy</a></li>
            <li className="hidden md:block">|</li>
            <li><a href="#" className="transition-colors">Legal</a></li>
            <li className="hidden md:block">|</li>
            <li><a href="#" className="transition-colors">Site Map</a></li>
          </ul>
          <div>India</div>
        </div>
      </div>
    </footer>
  );
}
