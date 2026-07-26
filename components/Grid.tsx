"use client";

import { motion, Variants } from "framer-motion";
import siteData from "../data/mockData.json";

export default function Grid() {
  const items = siteData.items;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
        opacity: 1, 
        y: 0, 
        transition: { duration: 0.6, ease: "easeOut" }
    },
  };

  return (
    // Removed ALL horizontal padding (px-0) for a 100% true edge-to-edge stretch
    <section className="w-full max-w-none pb-32 relative z-0 px-0">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="w-full columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 md:gap-6 space-y-4 md:space-y-6"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, black 51%, transparent 102%)",
          maskImage: "linear-gradient(to bottom, black 51%, transparent 102%)"
        }}
      >
        {items.map((item: any) => (
          <motion.div 
            key={item.id} 
            variants={itemVariants}
            className="break-inside-avoid relative rounded-xl overflow-hidden group cursor-pointer border border-white/10 bg-[#111]"
          >
            {item.type === "video" ? (
              <video 
                src={item.media} 
                autoPlay loop muted playsInline
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            ) : (
              <img 
                src={item.media} 
                alt={`Template ${item.id}`} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}