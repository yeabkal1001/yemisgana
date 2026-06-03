"use client";

import { motion } from 'framer-motion';
import { Building, Users, Heart, Lightbulb, BookOpen, Globe } from 'lucide-react';

const services = [
  {
    icon: Building,
    title: 'Infrastructure',
    description: 'Constructing modern, safe schools with electricity, water & sanitation.'
  },
  {
    icon: BookOpen,
    title: 'Learning Materials',
    description: 'Providing quality textbooks, resources & technology access.'
  },
  {
    icon: Users,
    title: 'Teacher Training',
    description: 'Equipping educators with skills for effective education.'
  },
  {
    icon: Lightbulb,
    title: 'Skills Development',
    description: 'Teaching practical skills for modern economic opportunities.'
  },
  {
    icon: Heart,
    title: 'Wellness Programs',
    description: 'Supporting student health, nutrition & mental wellness.'
  },
  {
    icon: Globe,
    title: 'Community Engagement',
    description: 'Building partnerships for sustainable transformation.'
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
    <section id="what-we-do" className="section bg-white">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="badge bg-blue-100 text-blue-900 inline-flex justify-center mb-6">
            <Building size={18} />
            <span>Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            Comprehensive<br />
            <span className="text-gradient">Education Solutions</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            We provide a complete ecosystem of educational solutions—from building modern schools to training teachers, providing resources, and fostering community partnerships.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ y: -12, transition: { duration: 0.3 } }}
                className="group relative"
              >
                <div className="relative bg-white rounded-2xl p-8 border border-slate-200 shadow-md hover:shadow-2xl hover:border-green-500/30 transition-all duration-300 h-full overflow-hidden">
                  {/* Top accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  {/* Icon */}
                  <div className="bg-gradient-to-br from-green-100 to-emerald-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={28} className="text-green-600" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Arrow */}
                  <div className="mt-6 inline-flex items-center text-green-600 font-semibold text-sm group-hover:gap-2 gap-1 transition-all">
                    <span>Learn more</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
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
