"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Users, Target, Zap, Award, Globe } from 'lucide-react';

const values = [
  { icon: Heart, title: 'Integrity', desc: 'Honesty and transparency in every action.', color: 'from-red-500 to-coral' },
  { icon: Users, title: 'Community', desc: 'Working together with local partners.', color: 'from-blue-500 to-cyan-500' },
  { icon: Target, title: 'Impact', desc: 'Measurable change that lasts generations.', color: 'from-emerald-500 to-teal-500' },
  { icon: Globe, title: 'Sustainability', desc: 'Long-term solutions for growth.', color: 'from-purple-500 to-pink-500' },
];

const timeline = [
  { year: '2018', milestone: 'Foundation', description: 'Started with a vision to transform education in Ethiopia' },
  { year: '2020', milestone: '5 Schools', description: 'First five schools built, reaching 500+ students' },
  { year: '2022', milestone: '15 Schools', description: 'Expansion across Gurage Zone, 3,000+ students' },
  { year: '2024', milestone: '25+ Schools', description: 'Serving 7,000+ students, building momentum' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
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

export function About() {
  return (
    <section id="about" className="section bg-gradient-to-br from-white via-blue-50/50 to-emerald-50/50 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-emerald-300 to-blue-300 opacity-15 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-300 to-emerald-300 opacity-10 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24 max-w-3xl"
        >
          <motion.div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-blue-100 border border-blue-200 backdrop-blur-sm">
              <Award size={14} className="text-blue-600" />
              <span className="text-xs font-semibold text-blue-900 uppercase">Our Story</span>
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-text-primary">
            A Journey of <span className="text-emerald-600">Impact</span>
          </h2>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-2xl">
            From a bold vision to transform education in rural Ethiopia, Yemisgana has grown into a beacon of hope, building not just schools but futures and opportunities for thousands of young lives.
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative h-96 md:h-full min-h-[450px]"
          >
            <div className="relative h-full rounded-3xl overflow-hidden shadow-2xl group">
              <Image
                src="/images/hero-bg.png"
                alt="Our journey"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 via-transparent to-transparent" />

              {/* Stat Badge with Glass Effect */}
              <motion.div
                className="absolute top-6 right-6 backdrop-blur-xl bg-white/80 rounded-2xl px-5 py-3 shadow-2xl border border-white/30 flex items-center gap-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Zap className="text-emerald-600" size={18} />
                <div>
                  <p className="text-base font-bold text-text-primary">6+</p>
                  <p className="text-xs text-text-secondary">Years</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-6 justify-center"
          >
            {timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                variants={itemVariants}
                className="group relative pl-10 pb-6 border-l-2 border-blue-200 hover:border-emerald-500 transition-colors"
              >
                {/* Timeline dot */}
                <div className="absolute -left-3.5 top-0 w-5 h-5 rounded-full bg-gradient-to-br from-emerald-500 to-blue-600 shadow-md group-hover:scale-125 transition-transform" />

                {/* Content */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl font-bold text-emerald-600">
                      {item.year}
                    </span>
                    <span className="text-lg font-bold text-text-primary">
                      {item.milestone}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-20 pt-16 border-t border-beige"
        >
          <motion.h3
            variants={itemVariants}
            className="text-3xl md:text-4xl font-serif font-bold mb-12 text-text-primary"
          >
            Our Core <span className="text-emerald-600">Values</span>
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
              <motion.div
                key={value.title}
                variants={itemVariants}
                className="group relative bg-white rounded-2xl p-6 border border-blue-100/50 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -4 }}
              >
                {/* Gradient accent top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-t-2xl scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />

                {/* Icon Background */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-blue-100 p-2.5 mb-4 group-hover:scale-110 transition-transform flex items-center justify-center">
                  <Icon size={22} className="text-emerald-600 w-full h-full" />
                </div>

                {/* Content */}
                <h4 className="text-base font-bold text-text-primary mb-2">
                  {value.title}
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
