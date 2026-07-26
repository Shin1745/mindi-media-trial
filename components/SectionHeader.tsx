"use client";

import { motion } from "framer-motion";

export default function SectionHeader() {
  return (
    <section className="px-8 max-w-[1400px] mx-auto w-full mt-10 mb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-8"
      >
        <div className="flex flex-col items-start gap-5">
          {/* Badge */}
          <div className="bg-[#1A2139] text-[#7E9CFF] px-3 py-1.5 rounded-md text-[11px] font-bold tracking-wider uppercase">
            WHICH TEMPLATE IS FOR ME?
          </div>
          
          {/* Headline */}
          <h2 className="text-[2.5rem] md:text-[3.5rem] font-medium tracking-tight leading-[1.1] max-w-xl">
            Premium templates built to drive results.
          </h2>
        </div>

        {/* View All Button */}
        <button className="bg-white text-black px-6 py-2.5 rounded-full text-[15px] font-semibold hover:bg-gray-200 transition-colors whitespace-nowrap mb-2">
          View all
        </button>
      </motion.div>
    </section>
  );
}