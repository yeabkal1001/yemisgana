"use client";

import { motion } from "framer-motion";
import { Users, Zap, Handshake } from "lucide-react";
import { SpotlightCard } from "@/components/ui/react-bits/spotlight-card";

const pillars = [
  {
    icon: Users,
    title: "Community‑First",
    desc: "We work hand-in-hand with local leaders, parents, and teachers — ensuring every project reflects authentic community needs and vision.",
    number: "01",
    spotlight: "rgba(181, 108, 77, 0.04)",
  },
  {
    icon: Zap,
    title: "Sustainable Design",
    desc: "Our construction methods prioritise durability, local resources, and environmental responsibility — built to serve generations.",
    number: "02",
    spotlight: "rgba(22, 51, 39, 0.04)",
  },
  {
    icon: Handshake,
    title: "Strategic Partnerships",
    desc: "Collaborating with government, NGOs, and sponsors to build networks that amplify impact and ensure long-term success.",
    number: "03",
    spotlight: "rgba(207, 161, 81, 0.04)",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

export function Approach() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden py-24 md:py-32 bg-[#FAF7F2] w-full flex flex-col items-center animate-fade-in"
    >
      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-20 max-w-3xl"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-[#163327]/10"
            style={{
              background: "rgba(22, 51, 39, 0.04)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#163327] animate-pulse" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#163327]">
              Our Approach
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-[#163327]">
            Three Core <span className="italic text-[#B56C4D]">Pillars</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg leading-relaxed text-gray-500 font-light">
            Every decision we take is guided by three unshakeable principles — ensuring meaningful, lasting transformation in every community we serve.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div key={pillar.title} variants={itemVariants} className="h-full">
                <SpotlightCard
                  spotlightColor={pillar.spotlight}
                  className="group relative flex flex-col h-full border border-[#163327]/5 bg-white p-8 rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#163327]/10 shadow-sm hover:shadow-md"
                >
                  {/* Giant number watermark */}
                  <span className="absolute -top-3 -right-2 text-8xl font-black font-sans pointer-events-none select-none transition-opacity duration-300 opacity-[0.04] group-hover:opacity-[0.08] text-[#163327]">
                    {pillar.number}
                  </span>

                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform mb-6"
                    style={{ background: "rgba(22, 51, 39, 0.05)" }}
                  >
                    <Icon size={20} className="text-[#163327]" />
                  </div>

                  <h3 className="text-lg font-bold uppercase tracking-tight text-[#163327] mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-light flex-grow">
                    {pillar.desc}
                  </p>

                  {/* Bottom accent bar */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl bg-[#B56C4D]" />
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
