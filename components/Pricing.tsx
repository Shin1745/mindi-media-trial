"use client";

import { motion } from "framer-motion";

export default function Pricing() {
  return (
    <section className="px-8 max-w-[1200px] mx-auto w-full mb-32">
      
      {/* Header Section */}
      <div className="flex flex-col items-start gap-6 mb-12">
        <div className="bg-[#1A2139] text-[#7E9CFF] px-3 py-1.5 rounded-md text-[11px] font-bold tracking-wider uppercase">
          DO YOU SELL ANYTHING ELSE?
        </div>
        <h2 className="text-[2.5rem] md:text-[3.5rem] font-medium tracking-tight leading-[1.1] max-w-2xl text-white">
          Providing all website-<br />solutions for your needs.
        </h2>
      </div>

      {/* Main Pricing Container */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        className="border border-white/10 rounded-[20px] overflow-hidden flex flex-col lg:flex-row bg-[#060606] divide-y lg:divide-y-0 lg:divide-x divide-white/10"
      >
        
        {/* Card 1: Single Template */}
        <div className="flex-1 p-8 md:p-10 flex flex-col">
          <span className="text-[10px] font-bold tracking-widest text-[#ababab] uppercase mb-6">
            One-time payment
          </span>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-[1.5rem] font-medium text-white tracking-tight">Single template</h3>
            <span className="text-[1.5rem] font-medium text-white">$129</span>
          </div>
          <p className="text-[#ababab] leading-relaxed mb-8 text-[15px]">
            Pick a template best suited for you, customize it, and launch.
          </p>

          {/* Add-ons */}
          <div className="flex flex-col border border-white/10 rounded-xl mb-8 bg-[#111]">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                <span className="text-[14px] font-medium text-white">Framer template</span>
              </div>
              <div className="w-4 h-4 rounded-full border-4 border-white bg-white"></div>
            </div>
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>
                <span className="text-[14px] font-medium text-white">Add Figma designs <span className="text-[#FF8800] text-[12px] ml-1">(+$39)</span></span>
              </div>
              <div className="w-4 h-4 rounded-full border border-white/20 bg-[#1c1c1c]"></div>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" /></svg>
                <span className="text-[14px] font-medium text-white">Add Done-for you <span className="text-[#FF8800] text-[12px] ml-1">(+$370)</span></span>
              </div>
              <div className="w-4 h-4 rounded-full border border-white/20 bg-[#1c1c1c]"></div>
            </div>
          </div>

          <span className="text-[10px] font-bold tracking-widest text-[#ababab] uppercase mb-4">Included:</span>
          <ul className="flex flex-col gap-4 mb-10">
            {['Instant access to chosen template', 'Lifetime template updates', '3 months Framer Pro', 'Step-by-step video tutorials', 'Use on unlimited sites'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-[14px] text-white font-medium">
                <svg className="w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                {item}
              </li>
            ))}
          </ul>

          <button className="mt-auto w-full bg-white text-black py-3 rounded-full text-[14px] font-semibold hover:bg-gray-200 transition-colors">
            Browse templates
          </button>
        </div>

        {/* Card 2: Bundle */}
        <div className="flex-1 p-8 md:p-10 flex flex-col">
          <span className="text-[10px] font-bold tracking-widest text-[#ababab] uppercase mb-6">
            One-time payment
          </span>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-[1.5rem] font-medium text-white tracking-tight">Bundle</h3>
            <div className="flex items-center gap-2">
              <span className="text-[1.5rem] font-medium text-white">$399</span>
              <span className="text-[1.2rem] font-medium text-[#ababab] line-through">$1,881</span>
            </div>
          </div>
          <p className="text-[#ababab] leading-relaxed mb-8 text-[15px]">
            Every template, unlimited sites. Build however you want.
          </p>

          <span className="text-[10px] font-bold tracking-widest text-[#ababab] uppercase mb-4 mt-[164px]">Included:</span>
          <ul className="flex flex-col gap-4 mb-10">
            {['All current templates', 'Early access to all future templates', 'Lifetime template updates', 'Use on unlimited sites', '3 months Framer Pro', 'Step-by-step video tutorials', 'Priority support'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-[14px] text-white font-medium">
                <svg className="w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                {item}
              </li>
            ))}
          </ul>

          <button className="mt-auto w-full bg-[#1c1c1c] text-white py-3 rounded-full text-[14px] font-semibold hover:bg-[#2a2a2a] transition-colors border border-white/5">
            Get the bundle
          </button>
        </div>

        {/* Card 3: Custom Project */}
        <div className="flex-1 p-8 md:p-10 flex flex-col">
          <span className="text-[10px] font-bold tracking-widest text-[#ababab] uppercase mb-6">
            One-time payment
          </span>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-[1.5rem] font-medium text-white tracking-tight">Custom project</h3>
            <span className="text-[1.5rem] font-medium text-white">$2,495</span>
          </div>
          <p className="text-[#ababab] leading-relaxed mb-8 text-[15px]">
            Designed from scratch for your brand, built in Framer.
          </p>

          {/* Add-ons */}
          <div className="flex flex-col border border-white/10 rounded-xl mb-8 bg-[#111]">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13h16" /></svg>
                <span className="text-[14px] font-medium text-white">Landing page</span>
              </div>
              <div className="w-4 h-4 rounded-full border-4 border-white bg-white"></div>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>
                <span className="text-[14px] font-medium text-white">Multi-page site</span>
              </div>
              <div className="w-4 h-4 rounded-full border border-white/20 bg-[#1c1c1c]"></div>
            </div>
          </div>

          <span className="text-[10px] font-bold tracking-widest text-[#ababab] uppercase mb-4">Included:</span>
          <ul className="flex flex-col gap-4 mb-10">
            {['Custom design, no template', 'CMS, SEO and launch included', 'Two revision rounds'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-[14px] text-white font-medium">
                <svg className="w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                {item}
              </li>
            ))}
          </ul>

          <button className="mt-auto w-full bg-[#1c1c1c] text-white py-3 rounded-full text-[14px] font-semibold hover:bg-[#2a2a2a] transition-colors border border-white/5">
            Book a discovery call
          </button>
        </div>

      </motion.div>
    </section>
  );
}