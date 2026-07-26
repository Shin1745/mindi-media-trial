"use client";

import { motion } from "framer-motion";

// The template thumbnails extracted from your source dump
const tickerCol1 = [
  "https://framerusercontent.com/images/zuJG6kXhxRnIhU5dJ0eP451O5sk.png",
  "https://framerusercontent.com/images/GKE7fSPUyq7ufjERpMf1PI1tw.png",
  "https://framerusercontent.com/images/qzntGnD12s4MC5fupuhMZzGk.png",
  "https://framerusercontent.com/images/g66HggktmMUlCjXcFLtXKHD18.png",
];

const tickerCol2 = [
  "https://framerusercontent.com/images/OWnQGlfUJaeyytfwmQBl34wLtE4.png",
  "https://framerusercontent.com/images/73SMnSf3pBluwJ5h9gwKxW5734.png",
  "https://framerusercontent.com/images/Z0CRrrxwTPqsPbGCyJX2maYBmEs.png",
  "https://framerusercontent.com/images/Tc6BToUalAJLVjjJQlNJl5LEhNE.png",
];

export default function Process() {
  return (
    <section className="px-8 max-w-[1200px] mx-auto w-full mb-32">
      
      {/* Section Header */}
      <div className="flex flex-col items-start gap-6 mb-12">
        <div className="bg-[#1A2139] text-[#7E9CFF] px-3 py-1.5 rounded-md text-[11px] font-bold tracking-wider uppercase">
          HOW DOES IT WORK?
        </div>
        <h2 className="text-[2.5rem] md:text-[3.5rem] font-medium tracking-tight leading-[1.1] max-w-2xl text-white">
          Go live within 1 hour, not months, weeks or even days.
        </h2>
      </div>

      {/* 3-Column Bento Layout */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        className="grid grid-cols-1 lg:grid-cols-3 border border-white/10 rounded-2xl overflow-hidden bg-[#060606]"
      >
        
        {/* Column 1: Step 1 (Ticker Top, Text Bottom) */}
        <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-white/10">
          <div className="h-[350px] relative overflow-hidden bg-[#0a0a0a] border-b border-white/10 flex items-center justify-center">
            {/* Tilted Wrapper */}
            <div className="absolute w-[150%] h-[150%] flex gap-4 rotate-12 scale-110">
              {/* Ticker 1 (Moves Up) */}
              <motion.div 
                animate={{ y: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
                className="flex flex-col gap-4 w-1/2"
              >
                {[...tickerCol1, ...tickerCol1].map((src, i) => (
                  <img key={i} src={src} alt="Template" className="rounded-md object-cover opacity-80" />
                ))}
              </motion.div>
              {/* Ticker 2 (Moves Down) */}
              <motion.div 
                animate={{ y: ["-50%", "0%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 18 }}
                className="flex flex-col gap-4 w-1/2"
              >
                {[...tickerCol2, ...tickerCol2].map((src, i) => (
                  <img key={i} src={src} alt="Template" className="rounded-md object-cover opacity-80" />
                ))}
              </motion.div>
            </div>
          </div>
          <div className="p-8 flex flex-col gap-4">
            <span className="bg-[#FF8800]/10 text-[#FF8800] w-fit px-3 py-1 rounded text-[11px] font-bold tracking-wider uppercase">
              Step 1
            </span>
            <h3 className="text-[1.5rem] font-medium text-white">Pick a template.</h3>
            <p className="text-[#ababab] leading-relaxed">
              Browse the collection of expert-crafted templates and select one best for you.
            </p>
          </div>
        </div>

        {/* Column 2: Step 2 (Video Top, Text Bottom) */}
        <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-white/10">
          <div className="h-[350px] relative overflow-hidden bg-[#0a0a0a] border-b border-white/10">
            <video 
              src="https://framerusercontent.com/assets/YSbF8OESHSbh608eBQqp8msHA.mp4" 
              autoPlay loop muted playsInline 
              className="w-full h-full object-cover object-center opacity-90" 
            />
          </div>
          <div className="p-8 flex flex-col gap-4">
            <span className="bg-[#FF8800]/10 text-[#FF8800] w-fit px-3 py-1 rounded text-[11px] font-bold tracking-wider uppercase">
              Step 2
            </span>
            <h3 className="text-[1.5rem] font-medium text-white">Make it yours.</h3>
            <p className="text-[#ababab] leading-relaxed">
              Change text, customize colors, and swap images with ease.
            </p>
          </div>
        </div>

        {/* Column 3: Step 3 (Text Top, Video Bottom) */}
        <div className="flex flex-col">
          <div className="p-8 flex flex-col gap-4 border-b border-white/10">
            <span className="bg-[#FF8800]/10 text-[#FF8800] w-fit px-3 py-1 rounded text-[11px] font-bold tracking-wider uppercase">
              Step 3
            </span>
            <h3 className="text-[1.5rem] font-medium text-white">Go live instantly.</h3>
            <p className="text-[#ababab] leading-relaxed">
              Launch your site in seconds with just one click, all in one platform.
            </p>
          </div>
          <div className="h-[350px] relative overflow-hidden bg-[#0a0a0a]">
            <video 
              src="https://framerusercontent.com/assets/jiZ1xo9EVg3oZV9MN9NY8TLl3E.mp4" 
              autoPlay loop muted playsInline 
              className="w-full h-full object-cover object-center opacity-90" 
            />
          </div>
        </div>

      </motion.div>
    </section>
  );
}