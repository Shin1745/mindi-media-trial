"use client";

import { motion } from "framer-motion";

export default function Creator() {
  return (
    <section className="px-8 max-w-[1200px] mx-auto w-full mb-20">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 mt-12">
        <div className="flex flex-col items-start gap-5">
          <div className="bg-[#1A2139] text-[#7E9CFF] px-3 py-1.5 rounded-md text-[11px] font-bold tracking-wider uppercase border border-[#7E9CFF]/10">
            WHO IS THE DESIGNER?
          </div>
          <h2 className="text-[2.5rem] md:text-[3.5rem] font-medium tracking-tight leading-[1.1] max-w-xl text-white">
            Meet the creator<br />behind the sites.
          </h2>
        </div>
        <a 
          href="https://cal.com/ramish-design/mentoring" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-white text-black px-6 py-3 rounded-full text-[14px] font-semibold hover:bg-gray-200 transition-colors whitespace-nowrap mb-2 flex items-center gap-2"
        >
          Book a coaching call with me <span>&rarr;</span>
        </a>
      </div>

      {/* Main Container */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        className="border border-white/10 rounded-[20px] overflow-hidden flex flex-col md:flex-row bg-[#060606]"
      >
        
        {/* Left: Video Profile */}
        <div className="w-full md:w-1/2 border-b md:border-b-0 md:border-r border-white/10 bg-[#0a0a0a]">
          <video 
            src="https://framerusercontent.com/assets/UhHrKhcrhV3BqnKIX98HSwfDds.mp4" 
            autoPlay loop muted playsInline 
            className="w-full h-full object-cover min-h-[500px]"
          />
        </div>

        {/* Right: Info & Stats */}
        <div className="w-full md:w-1/2 flex flex-col">
          
          {/* Bio Section */}
          <div className="p-10 md:p-14 border-b border-white/10 flex flex-col items-start justify-center flex-grow">
            <div className="bg-[#FF8800]/10 text-[#FF8800] px-3 py-1.5 rounded-md text-[10px] font-bold tracking-wider uppercase mb-8 border border-[#FF8800]/20">
              FOUNDER
            </div>
            
            <h3 className="text-[2rem] md:text-[2.5rem] font-medium tracking-tight leading-[1.2] text-white mb-6">
              Hey, I'm Ramish<br />Designer & Creator
            </h3>
            
            <div className="text-[#ababab] text-[14px] leading-relaxed space-y-4">
              <p>When I started my business, I realized speed was everything. Getting a website live meant getting customers through the door.</p>
              <p>Luckily, I knew how to design and build sites, so what could have taken weeks only took me hours.</p>
              <p>That first week, I had my website live, and sales rolling in.</p>
              <p>Now, I'm sharing my unfair advantage with other creative entrepreneurs so they can do the same.</p>
              <p>Launch faster without the cost or complexity.</p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2">
            <div className="p-8 border-r border-b border-white/10 flex flex-col items-center justify-center text-center">
              <span className="text-[2rem] font-medium text-white mb-2">6+</span>
              <span className="text-[13px] text-[#ababab]">Years building sites</span>
            </div>
            <div className="p-8 border-b border-white/10 flex flex-col items-center justify-center text-center">
              <span className="text-[2rem] font-medium text-white mb-2">100+</span>
              <span className="text-[13px] text-[#ababab]">Websites made</span>
            </div>
            <div className="p-8 border-r border-white/10 flex flex-col items-center justify-center text-center">
              <span className="text-[2rem] font-medium text-white mb-2">$100k+</span>
              <span className="text-[13px] text-[#ababab]">Revenue made in Framer</span>
            </div>
            <div className="p-8 flex flex-col items-center justify-center text-center">
              <span className="text-[2rem] font-medium text-white mb-2">2,000+</span>
              <span className="text-[13px] text-[#ababab]">Templates sold</span>
            </div>
          </div>

        </div>

      </motion.div>
    </section>
  );
}