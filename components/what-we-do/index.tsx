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
    <section id="what-we-do" className="section bg-slate-50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            What <span className="text-gradient">We Do</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Our holistic approach to educational transformation includes infrastructure, training, resources, and community engagement.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="group card hover:border-green-500 hover:shadow-xl"
              >
                <div className="w-12 h-12 rounded-lg bg-green-100 p-2 mb-4 group-hover:scale-110 transition-transform flex items-center justify-center">
                  <Icon size={24} className="text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
