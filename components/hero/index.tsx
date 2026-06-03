"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 },
  },
};

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden pt-24 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-color-bg-primary via-color-bg-primary to-color-bg-secondary">
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full blur-3xl opacity-5 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
        }}
      />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-5 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, var(--color-accent), var(--color-primary))',
        }}
      />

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
              <div className="badge badge-accent inline-flex">
                <Sparkles size={18} />
                <span>Transforming Education Across Ethiopia</span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.div variants={itemVariants}>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Building <span className="text-gradient">Schools</span>,
                <br />
                Unlocking <span className="text-gradient">Futures</span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-color-text-secondary max-w-2xl leading-relaxed">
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
            <motion.div variants={itemVariants} className="flex gap-8 pt-8 border-t border-color-light-gray">
              {[
                { number: '25+', label: 'Schools Built' },
                { number: '7k+', label: 'Students Reached' },
                { number: '500+', label: 'Teachers Trained' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl md:text-3xl font-bold" style={{ color: 'var(--color-primary)' }}>
                    {stat.number}
                  </p>
                  <p className="text-sm text-color-text-secondary mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div variants={imageVariants} className="relative h-96 md:h-full min-h-[500px]">
            <div className="relative h-full rounded-3xl overflow-hidden group">
              <Image
                src="/images/hero-bg.png"
                alt="School building in Ethiopia"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-color-dark/20 via-transparent to-transparent" />
              
              {/* Overlay card */}
              <motion.div
                className="absolute bottom-6 left-6 right-6 backdrop-blur-sm rounded-2xl px-6 py-4 bg-white/90"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <p className="font-semibold text-color-text-primary">Our Mission</p>
                <p className="text-sm text-color-text-secondary mt-1">Every school changes a community forever</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
