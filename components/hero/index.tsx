"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WordsPullUp } from "@/components/ui/words-pull-up";

export function Hero() {
  const triggerDonate = () => {
    window.dispatchEvent(new Event("open-donate-modal"));
  };

  const itemEase = [0.16, 1, 0.3, 1] as [number, number, number, number];

  return (
    <section className="relative w-full h-screen bg-[#FAF7F2] overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src="/images/hero-children.jpg"
          alt="Children in the Gurage Zone, Ethiopia"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Soft elegant warm gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/60 z-10" />
      </div>

      {/* Noise Overlay */}
      <div className="noise-overlay opacity-[0.12] mix-blend-overlay pointer-events-none z-10" />

      {/* Centered Hero Content */}
      <div className="relative z-20 w-full max-w-5xl px-6 flex flex-col items-center justify-center text-center gap-6 sm:gap-8 mt-12">
        {/* Title */}
        <div className="select-none flex justify-center items-center">
          <h1 className="font-sans font-medium text-[16vw] sm:text-[14vw] md:text-[12vw] lg:text-[10vw] xl:text-[9vw] leading-none tracking-[-0.07em] text-[#FAF7F2]">
            <WordsPullUp text="Yemisgana" showAsterisk={true} />
          </h1>
        </div>

        {/* Cinematic Subtitle */}
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: itemEase }}
          className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#CFA151] tracking-wide"
        >
          Building Schools. Creating Futures.
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55, ease: itemEase }}
          className="text-[#FAF7F2]/80 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl font-light"
        >
          Yemisgana is a dedicated charity organization bound by passion and commitment to uplift the educational ecosystem in the Gurage Zone, building schools and unlocking potential in thousands of young lives through community-driven action.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          onClick={triggerDonate}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7, ease: itemEase }}
          className="group flex items-center gap-2 pl-6 pr-2 py-2 bg-[#FAF7F2] text-[#163327] font-medium text-xs sm:text-sm uppercase tracking-widest rounded-full transition-all hover:gap-3 cursor-pointer shadow-lg hover:shadow-black/20"
        >
          <span>Support Our Mission</span>
          <div className="bg-[#163327] rounded-full w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-[#FAF7F2] transition-transform duration-300 group-hover:scale-110">
            <ArrowRight size={16} />
          </div>
        </motion.button>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[9px] tracking-[0.25em] uppercase text-[#FAF7F2]/60">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#FAF7F2]/60 to-transparent" />
      </motion.div>
    </section>
  );
}
