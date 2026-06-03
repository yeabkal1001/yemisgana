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
    <section className="relative w-full overflow-hidden pt-24 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-slate-50 to-white">
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full blur-3xl opacity-5 bg-gradient-to-br from-green-500 to-emerald-500 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-5 bg-gradient-to-br from-emerald-500 to-green-500 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <div className="badge inline-flex">
                <Sparkles size={18} className="text-green-600" />
                <span>Transforming Education Across Ethiopia</span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.div variants={itemVariants}>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900">
                Building <span className="text-gradient">Schools</span>,
                <br />
                Unlocking <span className="text-gradient">Futures</span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">
              We construct safe, modern educational facilities across Ethiopia's Gurage Zone. 25+ schools built, 7,000+ students reached, entire communities transformed through access to quality education.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="btn-primary inline-flex items-center gap-2 group">
                Get Involved Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-secondary inline-flex items-center gap-2">
                Learn Our Story
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="flex gap-8 pt-8 border-t border-slate-200">
              {[
                { number: '25+', label: 'Schools Built' },
                { number: '7k+', label: 'Students Reached' },
                { number: '500+', label: 'Teachers Trained' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-green-600">{stat.number}</p>
                  <p className="text-sm text-slate-600 mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            variants={imageVariants}
            className="relative h-96 md:h-full lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/hero-bg.png"
              alt="School building in Ethiopia"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />

            {/* Floating card */}
            <motion.div
              className="absolute bottom-6 left-6 bg-white rounded-2xl px-6 py-4 shadow-xl"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <p className="text-sm font-semibold text-slate-900">Our Impact</p>
              <p className="text-xs text-slate-600 mt-1">Changing lives, one school at a time</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
