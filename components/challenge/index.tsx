"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AlertTriangle, BookOpen, ShieldAlert, School } from "lucide-react";
import { SpotlightCard } from "@/components/ui/react-bits/spotlight-card";

const challengePoints = [
  {
    icon: AlertTriangle,
    title: "Structural Safety",
    desc: "Crumbling mud walls and deteriorating roofs pose daily hazards to learning.",
    spotlight: "rgba(181, 108, 77, 0.05)",
  },
  {
    icon: School,
    title: "Inadequate Seating",
    desc: "Dirt floors and lack of desks force many children to sit on logs or overcrowded benches.",
    spotlight: "rgba(22, 51, 39, 0.05)",
  },
  {
    icon: ShieldAlert,
    title: "No Basic Amenities",
    desc: "A complete absence of clean running water, electricity, or private sanitation facilities.",
    spotlight: "rgba(207, 161, 81, 0.05)",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Challenge() {
  return (
    <section
      id="challenge"
      className="relative overflow-hidden py-24 md:py-32 bg-[#F4F0E8] w-full flex flex-col items-center border-t border-[#163327]/5"
    >
      {/* Noise background for texture */}
      <div className="bg-noise opacity-[0.03] z-0 pointer-events-none" />

      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full self-start border border-[#B56C4D]/25 bg-[#B56C4D]/5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B56C4D] animate-pulse" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#B56C4D]">
                The Reality
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#163327] tracking-tight leading-[1.05]">
              The Stark Challenge in <span className="italic text-[#B56C4D]">Gurage Zone</span>
            </h2>

            <p className="text-sm sm:text-base text-[#1A1A1A]/80 leading-relaxed font-light mt-2">
              For thousands of children in rural Gurage Zone, pursuing an education means studying in decaying, safety-compromised mud houses. Dirt floors, lack of ventilation, and structural vulnerabilities make these environments poorly suited for learning.
            </p>

            {/* Accent Highlight box */}
            <div className="border-l-2 border-[#CFA151] pl-4 my-2">
              <p className="text-xs sm:text-sm italic font-serif text-[#163327]/90 leading-relaxed">
                "Our school classrooms are built with mud and wood. Rain leaks through the roof, and the ground is muddy. We just want a safe place to learn."
              </p>
            </div>

            {/* Custom Grid for points */}
            <div className="flex flex-col gap-4 mt-4">
              {challengePoints.map((item) => {
                const Icon = item.icon;
                return (
                  <SpotlightCard
                    key={item.title}
                    spotlightColor={item.spotlight}
                    className="flex gap-4 p-5 bg-white/70 backdrop-blur-sm border border-[#163327]/5 rounded-2xl shadow-sm transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#B56C4D]/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={18} className="text-[#B56C4D]" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-sm font-bold text-[#163327] uppercase tracking-wider">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500 leading-relaxed font-light">
                        {item.desc}
                      </p>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Visual Grid of Real Conditions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-6 grid grid-cols-2 gap-4 w-full h-[500px] sm:h-[600px]"
          >
            {/* Image 1: Dilapidated Mud School Exterior */}
            <motion.div
              variants={itemVariants}
              className="relative col-span-1 rounded-2xl overflow-hidden border border-[#163327]/10 group shadow-sm"
            >
              <Image
                src="/f234e0ef-5e51-49b7-a63b-c9524fc9f528.jpg"
                alt="Dilapidated school mud building exterior"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 300px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                <span className="text-[9px] uppercase tracking-widest text-[#CFA151] font-bold">
                  Exterior Condition
                </span>
                <p className="text-xs font-semibold mt-0.5 leading-tight">
                  Temporary mud & thatch classrooms
                </p>
              </div>
            </motion.div>

            {/* Image 2: Existing School Collage A */}
            <motion.div
              variants={itemVariants}
              className="relative col-span-1 rounded-2xl overflow-hidden border border-[#163327]/10 group shadow-sm"
            >
              <Image
                src="/9dffb4ea-0a0a-4ec8-9364-4ca50a758981.png"
                alt="Dilapidated classroom interior showing broken benches"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 300px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                <span className="text-[9px] uppercase tracking-widest text-[#CFA151] font-bold">
                  Classroom Floor
                </span>
                <p className="text-xs font-semibold mt-0.5 leading-tight">
                  Dirt grounds and decaying frames
                </p>
              </div>
            </motion.div>

            {/* Image 3: Existing School Collage B */}
            <motion.div
              variants={itemVariants}
              className="relative col-span-1 rounded-2xl overflow-hidden border border-[#163327]/10 group shadow-sm"
            >
              <Image
                src="/7871eddb-65fb-4e4d-ad88-02ecf4faf232.png"
                alt="dilapidated classroom view with dirt floors"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 300px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                <span className="text-[9px] uppercase tracking-widest text-[#CFA151] font-bold">
                  Learning Spaces
                </span>
                <p className="text-xs font-semibold mt-0.5 leading-tight">
                  Crumbling walls and zero lighting
                </p>
              </div>
            </motion.div>

            {/* Image 4: Gurage Zone Children Smiling */}
            <motion.div
              variants={itemVariants}
              className="relative col-span-1 rounded-2xl overflow-hidden border border-[#163327]/10 group shadow-sm"
            >
              <Image
                src="/9af86ad0-1671-4a65-b8d5-35a6ca32bd2e.jpg"
                alt="Hopeful children of Gurage Zone smiling outside their school"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 300px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                <span className="text-[9px] uppercase tracking-widest text-[#CFA151] font-bold">
                  The Purpose
                </span>
                <p className="text-xs font-semibold mt-0.5 leading-tight">
                  Hopeful hearts waiting for a change
                </p>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
