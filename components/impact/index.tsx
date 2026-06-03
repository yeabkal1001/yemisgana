"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { TrendingUp, Users, Award, Zap } from "lucide-react";
import { SpotlightCard } from "@/components/ui/react-bits/spotlight-card";
import { InfiniteMovingCards } from "@/components/ui/aceternity/infinite-moving-cards";

const stats = [
  { number: 25, suffix: "+", label: "Schools Built", icon: Award, spotlight: "rgba(22, 51, 39, 0.04)" },
  { number: 7000, suffix: "+", label: "Students Reached", icon: Users, spotlight: "rgba(181, 108, 77, 0.04)" },
  { number: 500, suffix: "+", label: "Teachers Trained", icon: TrendingUp, spotlight: "rgba(207, 161, 81, 0.04)" },
  { number: 30, suffix: "+", label: "Communities", icon: Zap, spotlight: "rgba(181, 108, 77, 0.04)" },
];

const progressItems = [
  { label: "Educational Access", value: 92 },
  { label: "Infrastructure Quality", value: 88 },
  { label: "Teacher Development", value: 85 },
  { label: "Community Engagement", value: 94 },
];

const testimonials = [
  { quote: "The new school gave my daughter a real future. Before, she walked 8km every day just to attend a crumbling building. Now she wants to become an engineer.", name: "Tigist Bekele", title: "Parent, Gurage Zone" },
  { quote: "Yemisgana didn't just build walls. They built hope. Teachers feel respected, students feel seen, and the community is proud.", name: "Ato Asefa Tadesse", title: "Village Elder, Butajira" },
  { quote: "I had never sat in a classroom with a real desk, chalk boards, or electricity. My first day at the new school — I cried. Happy tears.", name: "Mihret Alemu", title: "Grade 7 Student" },
  { quote: "As a teacher here for 12 years, the transformation has been extraordinary. Kids actually want to come to school now.", name: "Zerihun Hailu", title: "School Teacher" },
  { quote: "The vocational training lab opened a door I didn't know existed. I'm learning coding and plan to build apps for Ethiopian communities.", name: "Biruk Solomon", title: "Grade 11 Student" },
];

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {target >= 1000 ? count.toLocaleString() : count}
      {suffix}
    </span>
  );
}

export function Impact() {
  return (
    <section
      id="impact"
      className="relative overflow-hidden py-24 md:py-32 bg-[#FAF7F2] w-full flex flex-col items-center animate-fade-in"
    >
      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-20 max-w-3xl"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-[#163327]/10"
            style={{ background: "rgba(22, 51, 39, 0.04)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#163327] animate-pulse" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#163327]">
              Real Impact
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-[#163327]">
            Transforming Lives <br />
            <span className="italic text-[#B56C4D]">by the Numbers</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg leading-relaxed text-gray-500 font-light">
            Every school we build, every teacher we train, every student we reach — this is the pulse of Yemisgana's growing mission.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                viewport={{ once: true, margin: "-80px" }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={stat.spotlight}
                  className="group relative flex flex-col h-full border border-[#163327]/5 bg-white p-6 rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#163327]/10 shadow-sm"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[#B56C4D]" />

                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 animate-pulse-slow"
                    style={{ background: "rgba(22, 51, 39, 0.05)" }}
                  >
                    <Icon size={18} className="text-[#163327]" />
                  </div>

                  <div className="flex items-baseline gap-0.5 mb-1.5">
                    <span className="text-4xl md:text-5xl font-bold tracking-tight text-[#163327] tabular-nums">
                      <CountUp target={stat.number} suffix={stat.suffix} />
                    </span>
                  </div>

                  <p className="text-[10px] font-black uppercase tracking-widest text-[#B56C4D]">
                    {stat.label}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Impact Story: Image + Progress Bars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-24 items-center">
          {/* Left: Image bento */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 gap-3"
          >
            <div className="relative h-52 rounded-2xl overflow-hidden col-span-2 border border-[#163327]/5">
              <Image
                src="/images/third-hero-bg.png"
                alt="Students learning"
                fill
                className="object-cover"
                sizes="600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="relative h-36 rounded-2xl overflow-hidden border border-[#163327]/5">
              <Image
                src="/images/second-hero-bg.png"
                alt="School building"
                fill
                className="object-cover"
                sizes="300px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div
              className="relative h-36 rounded-2xl overflow-hidden border border-[#163327]/5 flex items-center justify-center bg-white shadow-sm"
            >
              <div className="text-center">
                <p className="text-4xl font-bold text-[#163327]">6+</p>
                <p className="text-[9px] font-extrabold uppercase tracking-widest text-[#B56C4D] mt-1">
                  Years Active
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Progress bars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-7"
          >
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#163327]">
              Our <span className="italic text-[#B56C4D]">Commitment</span> to Excellence
            </h3>

            {progressItems.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                viewport={{ once: true, margin: "-80px" }}
                className="flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#163327]">{item.label}</span>
                  <span className="text-sm font-bold text-[#B56C4D] tabular-nums">{item.value}%</span>
                </div>
                <div className="w-full h-[4px] rounded-full overflow-hidden bg-[#FAF7F2] border border-[#163327]/10">
                  <motion.div
                    className="h-full rounded-full bg-[#163327]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.value}%` }}
                    transition={{ duration: 1.3, ease: [0.25, 0.46, 0.45, 0.94] as const, delay: idx * 0.08 }}
                    viewport={{ once: true }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-24"
        >
          <h3 className="text-2xl md:text-3xl font-serif font-bold mb-10 text-center text-[#163327]">
            Voices from the <span className="italic text-[#B56C4D]">Community</span>
          </h3>
          <InfiniteMovingCards
            items={testimonials}
            direction="left"
            speed="slow"
            pauseOnHover={true}
          />
        </motion.div>

        {/* Milestones Cinematic Panel */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-80px" }}
          className="relative rounded-[2rem] overflow-hidden bg-[#163327]"
        >
          {/* Noise texture */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.06]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Radial warm glow */}
          <div
            className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(207,161,81,0.12) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(181,108,77,0.08) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 p-8 md:p-14 lg:p-16">
            {/* Overline */}
            <div className="flex items-center gap-3 mb-10">
              <div className="h-[1px] w-8 bg-[#CFA151]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#CFA151]">
                Milestones That Matter
              </span>
            </div>

            {/* Three columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-white/10">
              {[
                {
                  numeral: "25+",
                  accentLabel: "Schools Constructed",
                  body: "Modern, fully-equipped school buildings risen from the ground up across the Gurage Zone — each one a permanent anchor for a generation.",
                },
                {
                  numeral: "500+",
                  accentLabel: "Teachers Empowered",
                  body: "Local educators trained in contemporary pedagogy, classroom leadership, and digital tools — multiplying impact far beyond the classroom walls.",
                },
                {
                  numeral: "7,000+",
                  accentLabel: "Students Transformed",
                  body: "Children who once walked hours to crumbling mud shelters now study in inspiring, safe environments built to last decades.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: idx * 0.12 }}
                  viewport={{ once: true, margin: "-80px" }}
                  className="flex flex-col gap-4 py-10 md:py-0 md:px-10 first:pt-0 last:pb-0 first:md:pl-0 last:md:pr-0 group"
                >
                  {/* Large numeral */}
                  <span
                    className="text-6xl lg:text-7xl font-black tracking-tighter text-[#FAF7F2] leading-none tabular-nums"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {item.numeral}
                  </span>

                  {/* Gold accent label */}
                  <div className="flex items-center gap-2.5">
                    <div className="h-[2px] w-5 bg-[#CFA151] rounded-full transition-all duration-500 group-hover:w-8" />
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#CFA151]">
                      {item.accentLabel}
                    </span>
                  </div>

                  {/* Body */}
                  <p className="text-xs sm:text-sm text-[#FAF7F2]/65 leading-relaxed font-light">
                    {item.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
