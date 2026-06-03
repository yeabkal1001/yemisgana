"use client";

import { GraduationCap, Home, Users, BookOpen, Heart, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const goals = [
  {
    icon: GraduationCap,
    title: 'Expand Access',
    desc: 'Build and renovate schools in underserved communities across the Gurage Zone, ensuring every child has access to quality education.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Home,
    title: 'Improve Environments',
    desc: 'Create safe, modern, and inspiring spaces where students can thrive academically and feel proud of their schools.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Users,
    title: 'Community Ownership',
    desc: 'Engage local communities in every project, fostering deep ownership and ensuring sustainable, generational impact.',
    color: 'from-gold to-orange-500',
  },
  {
    icon: BookOpen,
    title: 'Enhance Resources',
    desc: 'Provide schools with books, computers, and learning materials to equip students for success in a digital world.',
    color: 'from-coral to-red-500',
  },
  {
    icon: Heart,
    title: 'Promote Equality',
    desc: 'Ensure girls and boys have equal opportunities to learn, grow, and lead in safe, welcoming environments.',
    color: 'from-purple-500 to-pink-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function Goals() {
  return (
    <section id="goals" className="section bg-gradient-to-br from-white via-emerald-50/40 to-blue-50/40 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-300 to-emerald-300 opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-300 to-blue-300 opacity-10 blur-3xl pointer-events-none" />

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
            <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              Our Goals
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-text-primary">
            Five Ambitious <span className="text-emerald-600">Goals</span>
          </h2>
          <p className="text-base md:text-lg text-secondary leading-relaxed max-w-2xl mx-auto">
            Five ambitious goals that guide our mission to transform education and unlock unlimited potential across Ethiopia.
          </p>
        </motion.div>

        {/* Goals Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {goals.map((goal, idx) => {
            const Icon = goal.icon;
            return (
              <motion.div
                key={goal.title}
                variants={itemVariants}
                className="group"
              >
                <div className="relative bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-6 border border-blue-100/50 hover:border-emerald-400/50 transition-all duration-300 h-full flex flex-col overflow-hidden shadow-md hover:shadow-xl hover:shadow-emerald-500/10 hover:scale-105">
                  {/* Gradient corner accent */}
                  <div className="absolute -top-3 -right-3 w-14 h-14 rounded-full bg-gradient-to-br from-emerald-300 to-blue-300 opacity-40 blur-lg" />

                  {/* Icon - Modern gradient */}
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-100 to-blue-100 p-2.5 mb-4 group-hover:scale-110 transition-transform relative z-10 flex-shrink-0 flex items-center justify-center shadow-md">
                    <Icon size={20} className="text-emerald-600 w-full h-full" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-text-primary mb-2 relative z-10">
                    {goal.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed flex-grow relative z-10">
                    {goal.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
