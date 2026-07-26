import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center py-5 bg-[#060606]/80 backdrop-blur-md text-white border-b border-white/5">
      <div className="flex items-center justify-between w-full max-w-[1200px] px-8 mx-auto relative">
        
        {/* Left: Logo */}
        <div className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <img 
            src="https://framerusercontent.com/images/IJzpbfJQNym0HsznaxMArf71yI.png" 
            alt="Browser.supply logo" 
            className="w-5 h-5 object-contain" 
          />
          <Link href="/">Browser.supply</Link>
        </div>
        
        {/* Center Menu */}
        <nav className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 gap-8 text-[15px] font-medium text-white">
          <Link href="#" className="hover:opacity-70 transition-opacity">Templates</Link>
          <Link href="#" className="hover:opacity-70 transition-opacity">Live examples</Link>
          <Link href="#" className="hover:opacity-70 transition-opacity">Support</Link>
          <Link href="#" className="hover:opacity-70 transition-opacity">Blog</Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-5">
            <Link href="https://x.com/ramishdotdesign" target="_blank" className="hover:opacity-70 transition-opacity">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.002 4.07H5.078z"/>
              </svg>
            </Link>
            <Link href="#" className="hover:opacity-70 transition-opacity">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </Link>
          </div>
          <button className="bg-white text-black px-5 py-2.5 rounded-full text-[15px] font-semibold hover:bg-gray-200 transition-colors">
            Bundle
          </button>
        </div>

      </div>
    </header>
  );
}