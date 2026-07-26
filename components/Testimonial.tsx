"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "The design is clean, easy to customize, professional, and versatile.",
    name: "Mark",
    image: "https://framerusercontent.com/images/7sPRiHDgnTZ2iVSNNc3vu2XLijk.png"
  },
  {
    quote: "This Framer template is excellent at elevating your online presence!",
    name: "Nic",
    image: "https://framerusercontent.com/images/s6RQSl8WNjkFUdewFboEMXUCFc.jpeg"
  },
  {
    quote: "Very well-built and optimized template. Made with an excellent design eye.",
    name: "Roni",
    image: "https://framerusercontent.com/images/t4C5dfaNAJLi3QITY3WhM9JYudk.png"
  },
  {
    quote: "The template is excellent! It is super easy to use and very beautiful.",
    name: "Aba",
    image: "https://framerusercontent.com/images/AJoSfbK1YMtwHAOA1JpzbjYkA.jpg"
  },
  {
    quote: "Brilliant template. Super well designed and easy to customise!",
    name: "Jacob",
    image: "https://framerusercontent.com/images/YDuXdXmHE1x1nsQb116QvW6D4M.png"
  }
];

const blurLayers = [
  { blur: "0.40625px", stops: "rgba(0,0,0,0) 0%, rgba(0,0,0,1) 12.5%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 37.5%" },
  { blur: "0.8125px",  stops: "rgba(0,0,0,0) 12.5%, rgba(0,0,0,1) 25%, rgba(0,0,0,1) 37.5%, rgba(0,0,0,0) 50%" },
  { blur: "1.625px",   stops: "rgba(0,0,0,0) 25%, rgba(0,0,0,1) 37.5%, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 62.5%" },
  { blur: "3.25px",    stops: "rgba(0,0,0,0) 37.5%, rgba(0,0,0,1) 50%, rgba(0,0,0,1) 62.5%, rgba(0,0,0,0) 75%" },
  { blur: "6.5px",     stops: "rgba(0,0,0,0) 50%, rgba(0,0,0,1) 62.5%, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 87.5%" },
  { blur: "13px",      stops: "rgba(0,0,0,0) 62.5%, rgba(0,0,0,1) 75%, rgba(0,0,0,1) 87.5%, rgba(0,0,0,0) 100%" },
  { blur: "26px",      stops: "rgba(0,0,0,0) 75%, rgba(0,0,0,1) 87.5%, rgba(0,0,0,1) 100%" },
  { blur: "52px",      stops: "rgba(0,0,0,0) 87.5%, rgba(0,0,0,1) 100%" }
];

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    // The negative margin pulls it up directly over the grid
    <section className="relative -mt-[350px] mb-20 px-8 flex flex-col items-center justify-center text-center max-w-[1200px] mx-auto w-full h-[400px] z-20 pointer-events-none">
      
      {/* 1. Background Blur Layers - Rotated 180 to fade downward over the images */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 hidden md:block" style={{ transform: "rotate(180deg)" }}>
        {blurLayers.map((layer, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              inset: 0,
              backdropFilter: `blur(${layer.blur})`,
              WebkitMaskImage: `linear-gradient(to top, ${layer.stops})`,
              maskImage: `linear-gradient(to top, ${layer.stops})`,
            }}
          />
        ))}
      </div>

      {/* 2. Foreground Content Container (Completely Transparent) */}
      <div className="relative w-full h-full flex items-center justify-center z-30 pointer-events-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            className="absolute flex flex-col items-center w-full px-4"
          >
            {/* Stars - Crisp solid white vectors */}
            <div className="flex gap-1.5 mb-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 fill-white text-white drop-shadow-md" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            
            {/* Quote */}
            <h3 className="text-[1.7rem] md:text-[2.2rem] font-medium max-w-3xl leading-[1.3] mb-8 tracking-tight text-white drop-shadow-lg">
              {testimonials[currentIndex].quote}
            </h3>
            
            {/* Author */}
            <div className="flex items-center gap-3">
              <img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].name}
                className="w-10 h-10 rounded-full object-cover border border-white/10 shadow-lg"
              />
              <span className="text-[#ababab] font-medium text-[15px] drop-shadow-md">{testimonials[currentIndex].name}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}