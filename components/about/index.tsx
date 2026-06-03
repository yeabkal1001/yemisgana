"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";
import { Heart, Users, Target, Globe } from "lucide-react";
import { SpotlightCard } from "@/components/ui/react-bits/spotlight-card";
import { WordsPullUpMultiStyle } from "@/components/ui/words-pull-up";

const values = [
  { icon: Heart, title: "Integrity", desc: "Unwavering honesty and transparency in everything we do.", spotlight: "rgba(181, 108, 77, 0.05)" },
  { icon: Users, title: "Collaboration", desc: "Side-by-side with local leaders, families, and communities.", spotlight: "rgba(22, 51, 39, 0.05)" },
  { icon: Target, title: "Empowerment", desc: "Giving communities the tools to own their own futures.", spotlight: "rgba(207, 161, 81, 0.05)" },
  { icon: Globe, title: "Sustainability", desc: "Lasting, practical solutions that serve generations.", spotlight: "rgba(22, 51, 39, 0.05)" },
];

const timeline = [
  { year: "2018", milestone: "Foundation", description: "Started with a bold vision to transform education in rural Ethiopia." },
  { year: "2020", milestone: "5 Schools", description: "First five schools built — 500+ students gained safe learning spaces." },
  { year: "2022", milestone: "15 Schools", description: "Expansion across Gurage Zone; 3,000+ students served." },
  { year: "2024", milestone: "25+ Schools", description: "Over 7,000 students impacted — and still growing." },
];

function AnimatedLetter({
  character,
  index,
  total,
  progress,
}: {
  character: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const charProgress = index / total;
  const start = charProgress - 0.1;
  const end = charProgress + 0.05;
  const startClamped = Math.max(0, Math.min(1, start));
  const endClamped = Math.max(0, Math.min(1, end));

  const opacity = useTransform(progress, [startClamped, endClamped], [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className={character === " " ? "mr-1.5" : "inline-block"}>
      {character === " " ? "\u00A0" : character}
    </motion.span>
  );
}

function ScrollRevealParagraph({ text }: { text: string }) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ["start 0.9", "end 0.3"],
  });

  const characters = text.split("");

  return (
    <p
      ref={paragraphRef}
      className="text-[#FAF7F2] text-sm sm:text-base leading-[1.65] flex flex-wrap tracking-normal font-light justify-center lg:justify-start"
    >
      {characters.map((char, index) => (
        <AnimatedLetter
          key={index}
          character={char}
          index={index}
          total={characters.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}

export function About() {
  const headingSegments = [
    { text: "We are Yemisgana,", className: "font-normal text-[#FAF7F2]" },
    { text: "a community-driven catalyst.", className: "italic font-serif text-[#CFA151]" },
    { text: "We build schools, supply resources, and empower educators in the Gurage Zone.", className: "font-normal text-[#FAF7F2]" },
  ];

  return (
    <section id="about" className="relative bg-[#FAF7F2] py-24 md:py-32 w-full overflow-hidden flex flex-col items-center animate-fade-in">
      {/* Inner Card Container - Split Layout */}
      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="bg-[#163327] rounded-[2rem] p-8 sm:p-12 md:p-16 lg:p-20 shadow-xl relative overflow-hidden">
          {/* Subtle noise overlay */}
          <div className="noise-overlay opacity-[0.06] z-0 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center w-full">
            {/* Left Side: Editorial Text */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-6 md:gap-8">
              {/* Top Label */}
              <span className="text-[#CFA151] font-bold text-[10px] sm:text-xs tracking-[0.2em] uppercase select-none">
                Educational Equity & Mission
              </span>

              {/* Main Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl leading-[0.95] sm:leading-[0.9] tracking-tight">
                <WordsPullUpMultiStyle segments={headingSegments} className="justify-center lg:justify-start" />
              </h2>

              {/* Divider */}
              <div className="h-[1px] w-20 bg-[#CFA151]/30 my-2" />

              {/* Body Paragraph Scroll Reveal */}
              <div className="w-full">
                <ScrollRevealParagraph text="Over the last six years, we have worked with local leaders, government authorities, and passionate donors. Together, we have successfully built and renovated over 12 schools, impacting the lives of over 7,000 students across Ethiopia." />
              </div>
            </div>

            {/* Right Side: Layered Photographic Element */}
            <div className="lg:col-span-5 relative w-full h-[320px] sm:h-[400px] flex items-center justify-center">
              {/* Background gold border ornament offset */}
              <div className="absolute inset-4 rounded-2xl border border-[#CFA151]/40 translate-x-3 translate-y-3 z-0" />
              
              {/* Image Framed Panel */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 z-10">
                <Image
                  src="/images/classroom.jpg"
                  alt="Children studying inside a school renovated by Yemisgana"
                  fill
                  className="object-cover object-center transition-transform duration-700 hover:scale-103"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 z-20">
                  <p className="text-[10px] uppercase tracking-widest text-[#CFA151] font-bold">
                    Classroom Impact
                  </p>
                  <p className="text-xs text-[#FAF7F2] opacity-80 mt-0.5">
                    Safe, modern facilities that promote learning.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values & Timeline Grid below the card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 mt-28 items-start">
          {/* Left Column: Core Values */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B56C4D]">
                Ethical Pillars
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#163327] mt-2">
                Our Core Values
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <SpotlightCard
                    key={v.title}
                    spotlightColor={v.spotlight}
                    className="flex flex-col p-6 bg-white border border-[#163327]/5 rounded-2xl h-full shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#163327]/5 flex items-center justify-center mb-4">
                      <Icon size={18} className="text-[#163327]" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#163327] mb-2">
                      {v.title}
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-light">
                      {v.desc}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>

          {/* Right Column: Timeline */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B56C4D]">
                Milestones
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#163327] mt-2">
                Our Journey of Impact
              </h3>
            </div>

            <div className="flex flex-col border-l border-[#163327]/10 pl-6 gap-8">
              {timeline.map((item) => (
                <div key={item.year} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#FAF7F2] border-2 border-[#163327]/20 transition-all duration-300 group-hover:border-[#B56C4D] group-hover:bg-[#B56C4D]" />

                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold tracking-widest text-[#163327] uppercase">
                      {item.year} — {item.milestone}
                    </span>
                    <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
