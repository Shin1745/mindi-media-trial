"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full px-8 py-12 max-w-[1200px] mx-auto text-[#ababab] text-[14px]">
      
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
        
        {/* Brand */}
        <div className="flex flex-col gap-4 max-w-xs">
          <h4 className="text-white text-[1.25rem] font-semibold tracking-tight">Browser.supply</h4>
          <p className="leading-relaxed">
            Launch your online business with a premium Framer website template.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <Link href="https://x.com/ramishdotdesign" target="_blank" className="hover:text-white transition-colors">
              {/* X Icon */}
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.002 4.07H5.078z"/></svg>
            </Link>
            <Link href="https://youtube.com/@ramish.design" target="_blank" className="hover:text-white transition-colors">
              {/* YouTube Icon */}
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </Link>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex gap-16 md:gap-24 font-medium text-white">
          <div className="flex flex-col gap-5">
            <Link href="#" className="hover:text-[#ababab] transition-colors">Templates</Link>
            <Link href="#" className="hover:text-[#ababab] transition-colors">Live examples</Link>
            <Link href="#" className="hover:text-[#ababab] transition-colors">Bundle</Link>
            <Link href="#" className="hover:text-[#ababab] transition-colors">Blog</Link>
          </div>
          <div className="flex flex-col gap-5">
            <Link href="#" className="hover:text-[#ababab] transition-colors">Quiz</Link>
            <Link href="#" className="hover:text-[#ababab] transition-colors">Support</Link>
            <Link href="#" className="hover:text-[#ababab] transition-colors">Privacy</Link>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4">
        <p>© 2026 browser.supply. <span className="text-white font-medium">Framer</span> website templates</p>
        <div className="flex items-center gap-3">
          <span>Created by</span>
          <img 
            src="https://framerusercontent.com/images/8Q3wD9sC3p4rB8rfGijPKdgNiRw.jpeg" 
            alt="Ramish Aziz" 
            className="w-6 h-6 rounded-full object-cover"
          />
          <span className="text-white font-medium">Ramish Aziz</span>
        </div>
      </div>

    </footer>
  );
}