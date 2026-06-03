"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { WordsPullUpMultiStyle } from "@/components/ui/words-pull-up";

export function WhatWeDo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const cardEase = [0.22, 1, 0.36, 1] as const;

  const headerLine1 = [
    { text: "Modern learning environments for future leaders.", className: "text-[#163327] font-normal" }
  ];
  const headerLine2 = [
    { text: "Built for impact. Powered by community.", className: "text-[#B56C4D] font-normal italic font-serif" }
  ];

  const cardsData = [
    {
      type: "image",
      imageUrl: "/images/hero-bg.jpg",
      bottomText: "Your support, their future."
    },
    {
      type: "content",
      number: "01",
      title: "School Construction",
      icon: "/9af86ad0-1671-4a65-b8d5-35a6ca32bd2e.jpg",
      checklist: [
        "Modern, safe classroom blocks",
        "Clean water & sanitation systems",
        "Access to electricity & light",
        "Long-term structural durability"
      ],
      link: "#get-involved"
    },
    {
      type: "content",
      number: "02",
      title: "Resource & Tech Access",
      icon: "/f234e0ef-5e51-49b7-a63b-c9524fc9f528.jpg",
      checklist: [
        "Over 10,000 books & textbooks",
        "Computers & digital training tools",
        "Complete science laboratory setup"
      ],
      link: "#get-involved"
    },
    {
      type: "content",
      number: "03",
      title: "Community & Capacity",
      icon: "/9dffb4ea-0a0a-4ec8-9364-4ca50a758981.png",
      checklist: [
        "Teacher training workshops",
        "Community ownership programs",
        "Student health & nutrition support"
      ],
      link: "#get-involved"
    }
  ];

  return (
    <section id="what-we-do" className="relative min-h-screen bg-[#FAF7F2] py-24 md:py-32 w-full overflow-hidden flex flex-col items-center">
      {/* Subtle background noise overlay */}
      <div className="bg-noise opacity-[0.06] z-0 pointer-events-none" />

      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8 relative z-10 flex flex-col gap-16 md:gap-20">
        {/* Header Text */}
        <div className="text-center md:text-left flex flex-col gap-3">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">
            <WordsPullUpMultiStyle segments={headerLine1} className="justify-center md:justify-start" />
          </h2>
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">
            <WordsPullUpMultiStyle segments={headerLine2} className="justify-center md:justify-start" />
          </h3>
        </div>

        {/* 4-Column Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:h-[480px] w-full"
        >
          {cardsData.map((card, idx) => {
            const delay = idx * 0.15;
            
            if (card.type === "image") {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.8, delay, ease: cardEase }}
                  className="relative rounded-2xl overflow-hidden h-[300px] lg:h-full group border border-[#163327]/5 shadow-sm"
                >
                  <Image
                    src={card.imageUrl || ""}
                    alt="Yemisgana community and students"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-103 z-0"
                    sizes="(max-width: 1024px) 100vw, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
                  <div className="absolute bottom-6 left-6 right-6 z-20">
                    <p className="text-[10px] uppercase tracking-widest text-[#CFA151] font-bold mb-1">
                      Our Impact
                    </p>
                    <h4 className="text-base sm:text-lg font-bold text-[#FAF7F2]">
                      {card.bottomText}
                    </h4>
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, delay, ease: cardEase }}
                className="bg-white rounded-2xl p-6 flex flex-col justify-between h-[340px] lg:h-full border border-[#163327]/5 hover:border-[#163327]/10 transition-colors shadow-sm hover:shadow-md group"
              >
                <div>
                  {/* Top Image Icon Row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden border border-[#163327]/10 flex-shrink-0">
                      <Image
                        src={card.icon || ""}
                        alt={card.title || ""}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 40px, 48px"
                      />
                    </div>
                    <span className="font-mono text-xs sm:text-sm text-gray-400 font-bold">
                      ({card.number})
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="text-lg font-bold text-[#163327] mb-4 select-none">
                    {card.title}.
                  </h4>

                  {/* Checklist Items */}
                  <ul className="flex flex-col gap-2.5">
                    {card.checklist?.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex gap-2 items-start">
                        <Check size={14} className="text-[#B56C4D] mt-[3px] stroke-[3] flex-shrink-0" />
                        <span className="text-xs text-gray-500 font-light leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Learn More Link */}
                <a
                  href={card.link}
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#163327] hover:text-[#B56C4D] transition-colors mt-6 w-fit"
                >
                  <span>Learn more</span>
                  <ArrowRight size={13} className="-rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
