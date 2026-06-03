"use client";

import { motion } from 'framer-motion';
import { Building, Users, Heart, Lightbulb, BookOpen, Globe } from 'lucide-react';

const services = [
  {
    icon: Building,
    title: 'School Infrastructure',
    description: 'Constructing modern, safe, and sustainable educational facilities with electricity, water, and sanitation systems.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: BookOpen,
    title: 'Educational Resources',
    description: 'Providing textbooks, learning materials, technology, and equipment to enhance the teaching and learning experience.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Users,
    title: 'Teacher Training',
    description: 'Offering professional development programs to empower educators with modern pedagogical methods and skills.',
    color: 'from-gold to-orange-500',
  },
  {
    icon: Heart,
    title: 'Wellness Programs',
    description: 'Supporting student health, nutrition, and mental wellness through comprehensive school health initiatives.',
    color: 'from-coral to-red-500',
  },
  {
    icon: Lightbulb,
    title: 'Skills Development',
    description: 'Teaching practical skills, technology, and entrepreneurship to prepare students for the modern economy.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Globe,
    title: 'Community Engagement',
    description: 'Building partnerships with local communities to ensure sustainable, locally-driven educational transformation.',
    color: 'from-indigo-500 to-blue-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="section bg-white relative overflow-hidden">
      {/* Background accents - minimal */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary opacity-2 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16 md:mb-24 max-w-3xl mx-auto"
        >
          <motion.div className="flex items-center justify-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-text-primary font-bold text-sm">
              <span className="w-2 h-2 rounded-full bg-text-primary" />
              What We Do
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-text-primary">
            We Champion the Bold to <span className="text-accent">Achieve the Extraordinary</span>
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
            Comprehensive educational solutions that transform communities through infrastructure, resources, training, and sustainable impact.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="group relative"
              >
                {/* Card */}
                <div className="relative bg-white rounded-2xl p-8 border border-light-gray hover:border-accent transition-all duration-300 h-full flex flex-col overflow-hidden shadow-md hover:shadow-xl hover:translate-y-[-6px]">
                  {/* Accent top bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />

                  {/* Icon - Lime Green Circle Background */}
                  <div className="w-16 h-16 rounded-full bg-accent text-text-primary p-3 mb-6 group-hover:scale-110 transition-transform relative z-10 flex items-center justify-center">
                    <Icon size={28} className="w-full h-full" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-text-primary mb-3 relative z-10">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed relative z-10 flex-grow">
                    {service.description}
                  </p>

                  {/* Arrow */}
                  <div className="mt-6 flex items-center gap-2 text-accent font-semibold text-sm relative z-10 group-hover:gap-3 transition-all">
                    <span>Learn more</span>
                    <span className="transition-transform group-hover:translate-x-2">→</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
