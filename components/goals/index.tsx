"use client";

import { GraduationCap, Home, Users, BookOpen, Heart } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { SpotlightCard } from "@/components/ui/react-bits/spotlight-card";

const goals = [
  {
    icon: GraduationCap,
    title: "Expand Access",
    desc: "Build and renovate schools in underserved communities so every child in the Gurage Zone has access to quality education.",
    spotlight: "rgba(22, 51, 39, 0.04)",
    num: "01",
  },
  {
    icon: Home,
    title: "Better Environments",
    desc: "Create safe, modern, and inspiring learning spaces where students feel proud and teachers thrive.",
    spotlight: "rgba(181, 108, 77, 0.04)",
    num: "02",
  },
  {
    icon: Users,
    title: "Community Ownership",
    desc: "Engage local communities at every stage so projects become deeply rooted and sustain for generations.",
    spotlight: "rgba(22, 51, 39, 0.04)",
    num: "03",
  },
  {
    icon: BookOpen,
    title: "Enhance Resources",
    desc: "Equip schools with books, computers, and vocational tools to prepare students for a digital economy.",
    spotlight: "rgba(207, 161, 81, 0.04)",
    num: "04",
  },
  {
    icon: Heart,
    title: "Promote Equality",
    desc: "Ensure girls and boys have equal opportunities to learn, lead, and thrive in safe environments.",
    spotlight: "rgba(181, 108, 77, 0.04)",
    num: "05",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

export function Goals() {
  return (
    <section
      id="goals"
      className="relative overflow-hidden py-24 md:py-32 bg-[#FAF7F2] w-full flex flex-col items-center"
    >
      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-20 max-w-3xl mx-auto"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-[#163327]/10"
            style={{ background: "rgba(22, 51, 39, 0.04)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#163327] animate-pulse" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#163327]">
              Our Goals
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-[#163327]">
            Five Bold <span className="italic text-[#B56C4D]">Targets</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg leading-relaxed text-gray-500 font-light">
            Five targets that guide everything we do — unlocking potential and transforming the educational landscape of the Gurage Zone.
          </p>
        </motion.div>

        {/* Goals bento-grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-5 w-full"
        >
          {/* Row 1: 3 text cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {goals.slice(0, 3).map((goal) => {
              const Icon = goal.icon;
              return (
                <motion.div key={goal.title} variants={itemVariants} className="h-full">
                  <SpotlightCard
                    spotlightColor={goal.spotlight}
                    className="group relative flex flex-col h-full border border-[#163327]/5 bg-white p-6 rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#163327]/10 shadow-sm hover:shadow-md"
                  >
                    <span className="absolute top-3 right-4 text-5xl font-black font-sans pointer-events-none select-none opacity-[0.04] text-[#163327]">
                      {goal.num}
                    </span>
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform mb-5"
                      style={{ background: "rgba(22, 51, 39, 0.05)" }}
                    >
                      <Icon size={18} className="text-[#163327]" />
                    </div>
                    <h3 className="text-base font-bold uppercase tracking-tight text-[#163327] mb-2">
                      {goal.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                      {goal.desc}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>

          {/* Row 2: 2 text cards + 1 beautiful photo card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
            {goals.slice(3).map((goal) => {
              const Icon = goal.icon;
              return (
                <motion.div key={goal.title} variants={itemVariants} className="h-full">
                  <SpotlightCard
                    spotlightColor={goal.spotlight}
                    className="group relative flex flex-col h-full border border-[#163327]/5 bg-white p-6 rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#163327]/10 shadow-sm hover:shadow-md"
                  >
                    <span className="absolute top-3 right-4 text-5xl font-black font-sans pointer-events-none select-none opacity-[0.04] text-[#163327]">
                      {goal.num}
                    </span>
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform mb-5"
                      style={{ background: "rgba(22, 51, 39, 0.05)" }}
                    >
                      <Icon size={18} className="text-[#163327]" />
                    </div>
                    <h3 className="text-base font-bold uppercase tracking-tight text-[#163327] mb-2">
                      {goal.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                      {goal.desc}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}

            {/* Bento Photo Card to balance grid and make it visually appealing */}
            <motion.div
              variants={itemVariants}
              className="h-full relative rounded-2xl overflow-hidden min-h-[220px] md:min-h-0 border border-[#163327]/5 group shadow-sm flex flex-col justify-end"
            >
              <Image
                src="/images/construction.jpg"
                alt="School construction in Ethiopia's Gurage Zone"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-103"
                sizes="(max-width: 1024px) 100vw, 400px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <span className="text-[10px] uppercase tracking-widest text-[#CFA151] font-bold">
                  On the Ground
                </span>
                <h4 className="text-sm font-bold text-white mt-1">
                  Active building projects changing lives daily.
                </h4>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
