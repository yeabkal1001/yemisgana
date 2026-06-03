"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, delay: 0.3 },
  },
};

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden pt-0 pb-0">
      {/* Full-height hero with background image */}
      <div className="relative h-screen max-h-[900px] w-full flex items-center">
        <Image
          src="/images/hero-education.png"
          alt="Students learning in modern classroom"
          fill
          className="object-cover"
          priority
        />
        
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/70 to-slate-900/40" />

        {/* Content positioned on the left */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl py-20"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-8">
              <div className="badge bg-green-100 text-green-900 inline-flex">
                <Sparkles size={16} />
                <span>Transforming Education in Ethiopia</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white mb-6"
            >
              Building<br />
              Schools,<br />
              Changing<br />
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Futures</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-white/90 mb-8 max-w-xl leading-relaxed"
            >
              We construct safe, modern schools across Ethiopia&apos;s Gurage Zone, providing quality education to thousands of students and empowering entire communities through opportunity.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <motion.a
                href="#get-involved"
                className="px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 inline-flex items-center gap-2 group shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Involved Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#about"
                className="px-8 py-4 rounded-lg font-semibold text-white bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm inline-flex items-center gap-2 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
              >
                Our Story
              </motion.a>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              variants={itemVariants}
              className="flex gap-8 md:gap-12 pt-8 border-t border-white/20"
            >
              {[
                { number: '25+', label: 'Schools Built' },
                { number: '7K+', label: 'Students' },
                { number: '500+', label: 'Teachers' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl md:text-3xl font-bold text-white">{stat.number}</p>
                  <p className="text-sm text-white/70 mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm text-white/60 font-medium">Scroll to explore</span>
          <svg className="w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
