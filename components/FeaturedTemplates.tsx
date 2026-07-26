"use client";

import { motion } from "framer-motion";

const templates = [
  {
    id: "selene",
    title: "Selene",
    isNew: true,
    category: "AI SAAS",
    price: "$129 USD",
    image: "https://framerusercontent.com/images/3uvfDsqIPM7q8rSaOGFyYwBlxTY.png"
  },
  {
    id: "zenna",
    title: "Zenna",
    isNew: false,
    category: "YOGA STUDIO",
    price: "$129 USD",
    image: "https://framerusercontent.com/images/vXvAWjYIGWTlsxGMwYYKkruTc.png"
  },
  {
    id: "traction",
    title: "Traction",
    isNew: false,
    category: "SMMA",
    price: "$129 USD",
    image: "https://framerusercontent.com/images/zuJG6kXhxRnIhU5dJ0eP451O5sk.png"
  }
];

export default function FeaturedTemplates() {
  return (
    <section className="px-8 max-w-[1200px] mx-auto w-full mb-32">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {templates.map((template, index) => (
          <motion.div 
            key={template.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.32, 0.72, 0, 1] }}
            className="flex flex-col group cursor-pointer"
          >
            {/* Image Container */}
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-[#111] mb-5">
              <img 
                src={template.image} 
                alt={template.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>

            {/* Info Container */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <h3 className="text-[1.35rem] font-medium text-white tracking-tight">
                  {template.title}
                </h3>
                
                {/* Custom Glowing Badge */}
                {template.isNew && (
                  <span className="bg-[#33D478]/10 text-[#33D478] px-2 py-1 rounded text-[10px] font-bold tracking-wider uppercase border border-[#33D478]/20">
                    New
                  </span>
                )}
              </div>
              
              {/* Meta Info */}
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-widest text-[#ababab] uppercase mt-1">
                <span>{template.category}</span>
                <span>•</span>
                <span>{template.price}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}