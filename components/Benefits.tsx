"use client";

import { motion } from "framer-motion";

export default function Benefits() {
  return (
    <section className="px-8 max-w-[1200px] mx-auto w-full mb-32">
      
      {/* Section Header */}
      <div className="flex flex-col items-start gap-6 mb-12">
        <div className="bg-[#1A2139] text-[#7E9CFF] px-3 py-1.5 rounded-md text-[11px] font-bold tracking-wider uppercase">
          WHY CHOOSE A TEMPLATE?
        </div>
        <h2 className="text-[2.5rem] md:text-[3.5rem] font-medium tracking-tight leading-[1.1] max-w-2xl text-white">
          Everything you need to launch.<br />All in one place, not a stack.
        </h2>
      </div>

      {/* Bento Grid Container */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        className="border border-white/10 rounded-2xl overflow-hidden flex flex-col bg-[#060606]"
      >
        
        {/* ROW 1 */}
        <div className="flex flex-col md:flex-row border-b border-white/10">
          
          {/* Tile 1: Responsive */}
          <div className="relative w-full md:w-[55%] min-h-[400px] md:min-h-[450px] border-b md:border-b-0 md:border-r border-white/10 p-8 md:p-10 flex flex-col justify-end">
            <div 
              className="absolute inset-0 h-[80%] pointer-events-none"
              style={{ WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent 100%)", maskImage: "linear-gradient(to bottom, black 40%, transparent 100%)" }}
            >
              <video src="https://framerusercontent.com/assets/jAEFGrxvDEsNVix8CRAWNtNslGc.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover object-top opacity-90" />
            </div>
            <h3 className="text-[1.35rem] leading-[1.4] font-medium text-white max-w-sm relative z-10 drop-shadow-md">
              Responsive straight out of the box. No coding or design required.
            </h3>
          </div>

          {/* Tile 2: Video Tutorials */}
          <div className="relative w-full md:w-[45%] min-h-[400px] md:min-h-[450px] p-8 md:p-10 flex flex-col justify-end bg-[#0a0a0a]">
            <div 
              className="absolute inset-0 h-[85%] pointer-events-none"
              style={{ WebkitMaskImage: "linear-gradient(to bottom, black 50%, transparent 100%)", maskImage: "linear-gradient(to bottom, black 50%, transparent 100%)" }}
            >
              <video src="https://framerusercontent.com/assets/giZNSxxsU70FwAyC41BzhRuSKU.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover object-top opacity-90" />
            </div>
            <h3 className="text-[1.35rem] leading-[1.4] font-medium text-white max-w-xs relative z-10 drop-shadow-md">
              Step-by-step video tutorials included by a real human.
            </h3>
          </div>

        </div>

        {/* ROW 2 */}
        <div className="flex flex-col md:flex-row">
          
          {/* Left Column (Contains 2 stacked tiles) */}
          <div className="w-full md:w-[55%] flex flex-col border-b md:border-b-0 md:border-r border-white/10">
            
            {/* Tile 3: SEO */}
            <div className="relative flex-1 min-h-[350px] border-b border-white/10 p-8 md:p-10 flex flex-col justify-end bg-[#0a0a0a]">
              <div 
                className="absolute inset-0 h-[80%] pointer-events-none"
                style={{ WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 100%)", maskImage: "linear-gradient(to bottom, black 30%, transparent 100%)" }}
              >
                <img src="https://framerusercontent.com/images/ImCLl9j8eQa9s1YaEDAHiV4mak.png" alt="SEO Features" className="w-full h-full object-cover object-top opacity-90" />
              </div>
              <h3 className="text-[1.35rem] leading-[1.4] font-medium text-white max-w-sm relative z-10 drop-shadow-md">
                Automatic SEO, sitemaps and full-control all ready in your site.
              </h3>
            </div>

            {/* Tile 4: CMS */}
            <div className="relative flex-1 min-h-[350px] p-8 md:p-10 flex flex-col justify-end bg-[#0a0a0a]">
              <div 
                className="absolute inset-0 h-[80%] pointer-events-none"
                style={{ WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent 100%)", maskImage: "linear-gradient(to bottom, black 40%, transparent 100%)" }}
              >
                <img src="https://framerusercontent.com/images/KYxadfiXMm0HJjrgXHzG4FOLN6w.png" alt="Built-in CMS" className="w-full h-full object-cover object-top opacity-90" />
              </div>
              <h3 className="text-[1.35rem] leading-[1.4] font-medium text-white max-w-sm relative z-10 drop-shadow-md">
                Easily create and manage content with a built-in CMS.
              </h3>
            </div>

          </div>

          {/* Right Column (Tall Tile) */}
          <div className="relative w-full md:w-[45%] min-h-[500px] md:min-h-full p-8 md:p-10 flex flex-col justify-end">
            <div 
              className="absolute inset-0 h-[90%] pointer-events-none"
              style={{ WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent 100%)", maskImage: "linear-gradient(to bottom, black 40%, transparent 100%)" }}
            >
              <video src="https://framerusercontent.com/assets/JJOJjt6a4FXkQggD1CfcIrMTQBs.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover object-center opacity-90" />
            </div>
            <h3 className="text-[1.35rem] leading-[1.4] font-medium text-white max-w-xs relative z-10 drop-shadow-md">
              Pro hosting included for fast and secure global sites.
            </h3>
          </div>

        </div>

      </motion.div>
    </section>
  );
}