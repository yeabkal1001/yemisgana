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
    transition: { duration: 0.7 },
  },
};

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-white via-blue-50 to-emerald-50">
      {/* Animated gradient background elements */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-emerald-300 to-blue-300 rounded-full blur-3xl opacity-20 animate-pulse" />
      <div className="absolute -bottom-20 -left-40 w-96 h-96 bg-gradient-to-br from-blue-300 to-emerald-300 rounded-full blur-3xl opacity-15" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8"
          >
            {/* Premium Badge */}
            <motion.div variants={itemVariants} className="inline-flex w-fit">
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-emerald-100 text-emerald-900 font-semibold text-sm border border-emerald-200 backdrop-blur-sm">
                <Sparkles size={16} className="text-emerald-600" />
                Transforming Education
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight text-text-primary"
            >
              Building <span className="text-emerald-600">Schools</span>,
              <br />
              Unlocking <span className="text-blue-600">Futures</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-text-secondary max-w-lg leading-relaxed"
            >
              Constructing safe, modern educational facilities across Ethiopia&apos;s Gurage Zone. We&apos;ve built 25+ schools, reaching 7,000+ students and transforming entire communities.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.a
                href="#get-involved"
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold inline-flex items-center gap-2 hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105 active:scale-95"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Involved
                <ArrowRight size={18} />
              </motion.a>
              <motion.a
                href="#about"
                className="px-8 py-3.5 rounded-xl bg-white text-text-primary font-semibold inline-flex items-center gap-2 border border-blue-100 hover:bg-blue-50 transition-all duration-300"
                whileHover={{ y: -2 }}
              >
                Learn More
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-6 pt-6"
            >
              {[
                { number: '25+', label: 'Schools Built' },
                { number: '7k+', label: 'Students' },
                { number: '500+', label: 'Teachers' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <p className="text-2xl font-bold text-emerald-600">{stat.number}</p>
                  <p className="text-sm text-text-secondary">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Large Image with Glass Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-96 md:h-full lg:h-[500px]"
          >
            <div className="relative h-full rounded-3xl overflow-hidden group shadow-2xl">
              <Image
                src="/images/hero-bg.png"
                alt="School building in Ethiopia"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent" />

              {/* Animated Elements */}
              <motion.div
                className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 opacity-30 blur-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 5, repeat: Infinity }}
              />

              {/* Info Card with Glass Effect */}
              <motion.div
                className="absolute bottom-6 left-6 backdrop-blur-xl bg-white/80 rounded-2xl px-6 py-4 shadow-2xl border border-white/20"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <p className="text-sm font-bold text-text-primary">Our Impact</p>
                <p className="text-xs text-text-secondary mt-1">Changing lives, one school at a time</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
