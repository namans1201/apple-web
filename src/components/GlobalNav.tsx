import { Search, ShoppingBag } from 'lucide-react';

const LINKS = ['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'AirPods', 'TV & Home', 'Entertainment', 'Accessories', 'Support'];

export function GlobalNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 h-[44px] bg-[rgba(22,22,23,0.8)] backdrop-blur-md z-50 text-xs">
      <div className="max-w-[1024px] mx-auto h-full px-4 flex items-center justify-between text-[#e8e8ed]">
        <button className="hover:text-white transition-colors">
          <svg viewBox="0 0 14 44" width="14" height="44" fill="currentColor">
            <path d="M13.0733 17.6814C13.0478 14.8953 15.352 13.535 15.459 13.468C14.1593 11.5647 12.1895 11.2721 11.4705 11.2334C10.024 11.087 8.653 12.0833 7.9128 12.0833C7.1725 12.0833 6.0468 11.2588 4.8517 11.2828C3.3032 11.3068 1.8617 12.1824 1.0543 13.5683C-0.58 16.3986 0.6385 20.5973 2.228 22.8803C3.0118 23.9982 3.9317 25.26 5.1613 25.2133C6.3478 25.1666 6.8123 24.4447 8.2435 24.4447C9.658 24.4447 10.0818 25.2133 11.3268 25.1893C12.5985 25.1426 13.3855 23.9996 14.164 22.8576C15.0593 21.5724 15.4308 20.315 15.4508 20.2523C15.419 20.2376 13.0988 19.349 13.0733 17.6814ZM10.5905 9.2435C11.246 8.4496 11.6843 7.3753 11.5645 6.2891C10.6308 6.3264 9.4795 6.9124 8.7963 7.697C8.2163 8.3616 7.6975 9.4674 7.8427 10.5293C8.887 10.6106 9.9328 10.0384 10.5905 9.2435Z" transform="translate(-1, 0)"/>
          </svg>
        </button>
        
        {LINKS.map(link => (
          <a key={link} href="#" className="hidden md:block opacity-80 hover:opacity-100 transition-opacity whitespace-nowrap">
            {link}
          </a>
        ))}

        <div className="flex items-center gap-4">
          <button className="opacity-80 hover:opacity-100"><Search size={14} /></button>
          <button className="opacity-80 hover:opacity-100"><ShoppingBag size={14} /></button>
        </div>
      </div>
    </nav>
  );
}
