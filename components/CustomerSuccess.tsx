"use client";

import { motion } from "framer-motion";

const testimonials = [
  { name: "Nic", quote: "This Framer template is excellent at elevating your online presence!", img: "https://framerusercontent.com/images/s6RQSl8WNjkFUdewFboEMXUCFc.jpeg" },
  { name: "Renan", quote: "Very nice. Intuitive, easy going, good to navigate. Just Awesome!", img: "https://framerusercontent.com/images/flqpdQpj9Gss07NyUdR3qJoW2z8.png" },
  { name: "Emon", quote: "The best part of the template is it's aesthetically pleasing and business focused.", img: "https://framerusercontent.com/images/rsOwxoPLJMmdBsj0DXv3jPk0M.png" },
  { name: "Widya", quote: "Beautiful design and is easy to set up! The tutorial helped me a lot.", img: "https://framerusercontent.com/images/o1NWynU4QcnyXE8Dud3iaK1D8I4.jpeg" },
  { name: "Dávid", quote: "Super easy to use and customise and also beautifully designed.", img: "https://framerusercontent.com/images/5ZPScgrf8boeeUumBEjvCS4cU.jpeg" },
  { name: "Mark", quote: "The design is clean, easy to custmize, professional, and versatile.", img: "https://framerusercontent.com/images/7sPRiHDgnTZ2iVSNNc3vu2XLijk.png" },
  { name: "Samar", quote: "The templates is so well designed and has a unique look to them.", img: "https://framerusercontent.com/images/xymVKq1jwIhJcW4e2p3nfXgLgfQ.jpeg" },
  { name: "Aba", quote: "The template is excellent! It is super easy to use and very beautiful.", img: "https://framerusercontent.com/images/AJoSfbK1YMtwHAOA1JpzbjYkA.jpg" },
  { name: "Nonso", quote: "One of the best templates I've used. Very professional and easy to modify.", img: "https://framerusercontent.com/images/exXAgAZjVJKJfIWx7hSduJjd81I.jpeg" }
];

export default function CustomerSuccess() {
  return (
    <section className="px-8 max-w-[1200px] mx-auto w-full mb-32">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col items-start gap-5">
          <div className="bg-[#1A2139] text-[#7E9CFF] px-3 py-1.5 rounded-md text-[11px] font-bold tracking-wider uppercase">
            HAS ANYONE ELSE TRIED IT?
          </div>
          <h2 className="text-[2.5rem] md:text-[3.5rem] font-medium tracking-tight leading-[1.1] max-w-xl text-white">
            Trusted by 2k+ customers around the globe.
          </h2>
        </div>
        <button className="bg-white text-black px-6 py-2.5 rounded-full text-[15px] font-semibold hover:bg-gray-200 transition-colors whitespace-nowrap mb-2 flex items-center gap-2">
          See real customer websites 
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>

      {/* Main Bordered Container */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        className="border border-white/10 rounded-[20px] overflow-hidden flex flex-col bg-[#060606]"
      >
        
        {/* 3x3 Testimonial Grid (using gap trick for perfect borders) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-white/10 border-b border-white/10">
          {testimonials.map((testimony, index) => (
            <div key={index} className="bg-[#060606] p-8 flex flex-col justify-between min-h-[280px]">
              <div className="flex flex-col gap-6">
                <div className="flex gap-1.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-white text-white" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <h3 className="text-[1.25rem] font-medium text-white leading-[1.4] tracking-tight">
                  {testimony.quote}
                </h3>
              </div>
              <div className="flex items-center gap-3 mt-8">
                <img src={testimony.img} alt={testimony.name} className="w-8 h-8 rounded-full object-cover" />
                <span className="text-[#ababab] font-medium text-[14px]">{testimony.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Matt Case Study Section */}
        <div className="flex flex-col md:flex-row bg-[#060606]">
          {/* Video Left */}
          <div className="w-full md:w-[45%] h-[400px] md:h-auto border-b md:border-b-0 md:border-r border-white/10 bg-[#0a0a0a]">
            <video 
              src="https://framerusercontent.com/assets/AaTTiVz5ijj8cnTBnwbSPydb0.mp4" 
              autoPlay loop muted playsInline 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Text Right */}
          <div className="w-full md:w-[55%] p-10 md:p-14 flex flex-col justify-center">
            <h2 className="text-[2.2rem] md:text-[3rem] font-medium tracking-tight leading-[1.1] text-white mb-6">
              Matt launched his new site in less than 1 hour.
            </h2>
            
            <p className="text-[#ababab] leading-relaxed mb-4 text-[15px]">
              From burning out on 12-hour gym shifts to running his own online coaching business, on his own terms.
            </p>
            <p className="text-[#ababab] leading-relaxed mb-4 text-[15px]">
              Matt had tried the agency route before. Thousands of dollars later, he had a terrible site and zero control over it.
            </p>
            <p className="text-[#ababab] leading-relaxed mb-8 text-[15px]">
              I showed him the right template. We sat in a café, he made the edits himself, and launched in 1 hour.
            </p>

            {/* Blockquote styling */}
            <div className="border-l border-white/20 pl-5 py-1 mb-10">
              <p className="text-white font-medium text-[15px]">
                No design skills. No coding. Barely any laptop experience. Didn't need any.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-black px-6 py-3 rounded-full text-[14px] font-semibold hover:bg-gray-200 transition-colors w-full sm:w-auto">
                View template Matt used
              </button>
              <button className="bg-[#1c1c1c] text-white px-6 py-3 rounded-full text-[14px] font-semibold hover:bg-[#2a2a2a] transition-colors w-full sm:w-auto">
                View other customers' sites
              </button>
            </div>
          </div>
        </div>

      </motion.div>
    </section>
  );
}