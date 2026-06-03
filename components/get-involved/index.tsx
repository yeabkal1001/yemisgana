"use client";

import { motion } from "framer-motion";
import { Heart, Users, Share2, ArrowRight } from "lucide-react";
import { SpotlightCard } from "@/components/ui/react-bits/spotlight-card";

const actions = [
  {
    icon: Heart,
    title: "Support Our Mission",
    desc: "Every donation directly funds construction, resources, and programs. Your gift transforms lives—one child at a time.",
    cta: "Donate Now",
    href: "#",
    featured: true,
    spotlight: "rgba(207, 161, 81, 0.1)",
  },
  {
    icon: Users,
    title: "Volunteer Your Skills",
    desc: "Join our movement—on the ground in Ethiopia or remotely. We need builders, teachers, designers, and passionate changemakers.",
    cta: "Get Involved",
    href: "#",
    featured: false,
    spotlight: "rgba(22, 51, 39, 0.04)",
  },
  {
    icon: Share2,
    title: "Amplify Our Reach",
    desc: "Share our mission with your network. Awareness and word-of-mouth build the strongest foundation for collective change.",
    cta: "Share Our Story",
    href: "#",
    featured: false,
    spotlight: "rgba(181, 108, 77, 0.04)",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function GetInvolved() {
  const triggerDonate = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new Event("open-donate-modal"));
  };

  return (
    <section
      id="get-involved"
      className="relative overflow-hidden py-24 md:py-32 bg-[#FAF7F2] w-full flex flex-col items-center"
    >
      {/* Background line patterns */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(22, 51, 39, 0.1) 2px,
            rgba(22, 51, 39, 0.1) 4px
          )`,
        }}
      />

      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16 md:mb-20 max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#163327]/10"
              style={{ background: "rgba(22, 51, 39, 0.04)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#163327] animate-pulse" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#163327]">
                Join Us
              </span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-[#163327]">
            Make a Difference <br />
            <span className="italic text-[#B56C4D]">Start Today</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto font-light">
            Whether through financial support, volunteer action, or advocacy, there are multiple ways to be part of this transformative journey.
          </p>
        </motion.div>

        {/* Action Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 w-full"
        >
          {actions.map((action, idx) => {
            const Icon = action.icon;
            const isDonate = action.cta === "Donate Now";
            return (
              <motion.div key={action.title} variants={itemVariants} className="h-full">
                <SpotlightCard
                  spotlightColor={action.spotlight}
                  className={`group relative flex flex-col h-full border rounded-2xl p-8 ${
                    action.featured
                      ? "bg-[#163327] border-[#163327] shadow-xl text-[#FAF7F2]"
                      : "bg-white border-[#163327]/5 hover:border-[#163327]/15"
                  }`}
                >
                  <div className="flex flex-col h-full relative z-10">
                    {/* Icon */}
                    <div
                      className={`w-12 h-12 rounded-xl mb-6 flex-shrink-0 flex items-center justify-center transition-transform group-hover:scale-105 ${
                        action.featured
                          ? "bg-white/10 text-[#CFA151] border border-white/10 shadow-md"
                          : "bg-[#163327]/5 text-[#163327] border border-[#163327]/10 shadow-sm"
                      }`}
                    >
                      <Icon size={20} className="stroke-[2]" />
                    </div>

                    {/* Content */}
                    <h3 className={`text-lg font-bold mb-3 tracking-tight select-none ${
                      action.featured ? "text-[#FAF7F2]" : "text-[#163327]"
                    }`}>
                      {action.title}
                    </h3>
                    <p className={`text-xs sm:text-sm leading-relaxed font-light flex-grow mb-8 ${
                      action.featured ? "text-[#FAF7F2]/80" : "text-gray-500"
                    }`}>
                      {action.desc}
                    </p>

                    {/* CTA Button */}
                    <motion.a
                      href={action.href}
                      onClick={isDonate ? triggerDonate : undefined}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-widest transition-all w-fit group ${
                        action.featured
                          ? "bg-[#CFA151] text-black shadow-lg hover:bg-[#FAF7F2] cursor-pointer"
                          : "bg-[#163327]/5 border border-[#163327]/10 text-[#163327] hover:bg-[#163327]/10 cursor-pointer"
                      }`}
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>{action.cta}</span>
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </motion.a>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center bg-white rounded-2xl p-10 md:p-12 border border-[#163327]/5 shadow-sm w-full"
        >
          <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4 text-[#163327] tracking-tight">
            Questions? We&apos;d Love to Connect
          </h3>
          <p className="text-sm text-gray-500 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
            Reach out to learn more about our programs, partnership opportunities, or how you can contribute to this mission.
          </p>
          <motion.a
            href="mailto:contact@yemisgana.org"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#163327] text-[#FAF7F2] font-bold hover:bg-[#FAF7F2] hover:text-[#163327] border border-[#163327] transition-all text-[10px] sm:text-xs uppercase tracking-widest cursor-pointer shadow-md hover:scale-105"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Contact Us</span>
            <ArrowRight size={14} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
