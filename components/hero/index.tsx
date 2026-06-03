"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden pt-20 pb-16 md:pt-24 md:pb-20 bg-white">
      {/* Warm textured background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(139, 125, 115, 0.02) 2px,
            rgba(139, 125, 115, 0.02) 4px
          )`,
        }}
      />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8"
          >
            {/* Bright Green Badge */}
            <motion.div variants={itemVariants} className="inline-flex w-fit">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-primary font-bold text-sm">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Transforming Education
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight text-text-primary"
            >
              Your{" "}
              <span className="text-accent">Trusted</span>
              <br />
              Education Partner
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-text-secondary max-w-lg leading-relaxed"
            >
              Building safe, modern schools across Ethiopia&apos;s Gurage Zone and unlocking limitless potential in thousands of young lives.
            </motion.p>

            {/* Green CTA Button */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-3 pt-4"
            >
              <motion.a
                href="#get-involved"
                className="btn btn-primary btn-lg inline-flex items-center gap-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Free Consultation
                <ArrowRight size={18} />
              </motion.a>
            </motion.div>

            {/* Category Tags */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3 pt-4"
            >
              {["EDUCATION", "IMPACT", "COMMUNITY"].map((tag) => (
                <div
                  key={tag}
                  className="px-4 py-2 rounded-full bg-light-gray text-text-primary text-xs font-semibold"
                >
                  {tag}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Large Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-96 md:h-96 lg:h-[500px]"
          >
            <div className="relative h-full rounded-3xl overflow-hidden shadow-lg group">
              <Image
                src="/images/hero-bg.png"
                alt="School building in Ethiopia"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-overlay" />

              {/* Lime Green Accent Circle */}
              <motion.div
                className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-accent opacity-80"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              {/* White Info Badge */}
              <motion.div
                className="absolute bottom-6 left-6 bg-white rounded-2xl px-5 py-4 shadow-lg"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
              >
                <p className="text-sm font-bold text-text-primary">Education</p>
                <p className="text-xs text-text-tertiary">In Ethiopia</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
