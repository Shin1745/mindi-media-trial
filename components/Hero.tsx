"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-40 pb-16 px-8 max-w-[1400px] mx-auto flex flex-col items-start text-left w-full">
      
      {/* Badge */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-[#1A2139] text-[#7E9CFF] px-3 py-1.5 rounded-md text-xs font-bold tracking-wide mb-8 flex items-center gap-2"
      >
        <svg className="w-4 h-4 fill-current" viewBox="0 0 19.5 19.5" xmlns="http://www.w3.org/2000/svg">
  <path d="M 4.659 2.665 L 15.375 2.665 L 15.375 7.868 L 10.017 7.868 Z M 4.659 7.868 L 10.017 7.868 L 15.375 13.072 L 4.659 13.072 Z M 4.659 13.072 L 10.017 13.072 L 10.017 18.275 Z" />
</svg>
        FRAMER TEMPLATES
      </motion.div>

      {/* Main Heading */}
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
        className="text-[3.5rem] md:text-[5.5rem] font-medium tracking-tight leading-[1.05] max-w-4xl"
      >
        No back-and-forth with<br />AI. Pick, edit, publish.
      </motion.h1>
      
      {/* Action Buttons & Ratings */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        className="mt-12 flex flex-wrap items-center gap-4 w-full"
      >
        <button className="bg-white text-black px-6 py-3.5 rounded-full text-[15px] font-semibold hover:bg-gray-200 transition-colors">
          Pick your template
        </button>
        <button className="bg-[#1C1C1C] text-white px-6 py-3.5 rounded-full text-[15px] font-semibold hover:bg-[#2A2A2A] transition-colors border border-white/5">
          Or get matched with the perfect one
        </button>
        
        {/* Real Rating Avatar block */}
        <div className="hidden lg:flex items-center gap-3 ml-auto mr-12">
           <div className="flex -space-x-3">
              <img 
                src="https://framerusercontent.com/images/NO2n5VWQN9B8C02q8GAweTKXg.png" 
                alt="Rated User 1" 
                className="w-10 h-10 rounded-full border-2 border-[#060606] object-cover relative z-0"
              />
              <img 
                src="https://framerusercontent.com/images/p95MazKXIovZxRGEEpNLYorR2c.png" 
                alt="Rated User 2" 
                className="w-10 h-10 rounded-full border-2 border-[#060606] object-cover relative z-10"
              />
              <img 
                src="https://framerusercontent.com/images/a3F8QKnFEFPdezQ4MKzIo7Pu4.jpeg" 
                alt="Rated User 3" 
                className="w-10 h-10 rounded-full border-2 border-[#060606] object-cover relative z-20"
              />
           </div>
           <div className="flex items-center gap-2 text-[13px] font-bold tracking-widest text-[#fffbf7]">
              <span className="text-white text-base leading-none">★</span> RATED 4.92/5
           </div>
        </div>
      </motion.div>

    </section>
  );
}