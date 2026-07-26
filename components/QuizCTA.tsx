"use client";

import { motion } from "framer-motion";

// Background images for the scrolling ticker
const column1 = [
  "https://framerusercontent.com/images/7SyOlg60eFZvlzHMfIl0PF8hxU.png",
  "https://framerusercontent.com/images/Qm7mnxFcLW6S48QyE7EqMjNMtLw.png",
  "https://framerusercontent.com/images/0f6PkaqiLZfN1bsbnPHZ2f4uLI.png",
];

const column2 = [
  "https://framerusercontent.com/images/B2ytiq7HEegjgOAi39MdrRcyA.png",
  "https://framerusercontent.com/images/Uqnf1PgPkwidxgvwWdOhxPFHM8.png",
  "https://framerusercontent.com/images/fDnhhjNDTWzcqF3Z2xqMhuftWw.png",
];

const column3 = [
  "https://framerusercontent.com/images/zuJG6kXhxRnIhU5dJ0eP451O5sk.png",
  "https://framerusercontent.com/images/GKE7fSPUyq7ufjERpMf1PI1tw.png",
  "https://framerusercontent.com/images/qzntGnD12s4MC5fupuhMZzGk.png",
];

export default function QuizCTA() {
  return (
    <section className="relative w-full py-40 bg-[#060606] overflow-hidden flex items-center justify-center">
      
      {/* 1. Background Grid Ticker */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.35]"
        style={{
          // Fades out the top, bottom, left, and right edges so it blends into the black background
          WebkitMaskImage: "radial-gradient(ellipse at center, black 10%, transparent 70%)",
          maskImage: "radial-gradient(ellipse at center, black 10%, transparent 70%)"
        }}
      >
        <div className="flex gap-4 w-[120%] h-[200%] -translate-x-[10%] -translate-y-[25%]">
          {/* Col 1 */}
          <motion.div 
            animate={{ y: ["0%", "-33.33%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
            className="flex flex-col gap-4 w-1/3"
          >
            {[...column1, ...column1, ...column1].map((src, i) => (
              <img key={i} src={src} className="w-full h-auto rounded-lg object-cover" alt="" />
            ))}
          </motion.div>

          {/* Col 2 (Slower, reverse direction) */}
          <motion.div 
            animate={{ y: ["-33.33%", "0%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
            className="flex flex-col gap-4 w-1/3"
          >
            {[...column2, ...column2, ...column2].map((src, i) => (
              <img key={i} src={src} className="w-full h-auto rounded-lg object-cover" alt="" />
            ))}
          </motion.div>

          {/* Col 3 */}
          <motion.div 
            animate={{ y: ["0%", "-33.33%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 35 }}
            className="flex flex-col gap-4 w-1/3"
          >
            {[...column3, ...column3, ...column3].map((src, i) => (
              <img key={i} src={src} className="w-full h-auto rounded-lg object-cover" alt="" />
            ))}
          </motion.div>
        </div>
      </div>

      {/* 2. Foreground Content */}
      <div className="px-8 max-w-[1200px] mx-auto w-full relative z-20 flex flex-col md:flex-row items-end justify-between gap-10 mt-20">
        
        {/* Left Side: Text */}
        <div className="flex flex-col items-start gap-5 max-w-xl">
          <div className="bg-[#2A2B4A]/80 backdrop-blur-sm text-[#7E9CFF] px-3 py-1.5 rounded-md text-[10px] font-bold tracking-wider uppercase border border-[#7E9CFF]/10">
            60-SECOND QUIZ
          </div>
          
          <h2 className="text-[2.5rem] md:text-[3.5rem] font-medium tracking-tight leading-[1.1] text-white">
            Not sure which<br />template is for you?
          </h2>
          
          <p className="text-[#ababab] leading-relaxed text-[15px] mt-2">
            Answer a few short questions and get matched with a<br />website template perfect for your business, with <span className="text-white font-semibold">30% off.</span>
          </p>
        </div>

        {/* Right Side: Button */}
        <a 
          href="https://browsersupply.typeform.com/template-quiz" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-white text-black px-6 py-3 rounded-full text-[14px] font-semibold hover:bg-gray-200 transition-colors whitespace-nowrap flex items-center gap-2 mb-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          Take the quiz <span>&rarr;</span>
        </a>

      </div>
    </section>
  );
}