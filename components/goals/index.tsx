"use client";

import { GraduationCap, Home, Users, BookOpen, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const goals = [
  {
    icon: GraduationCap,
    title: 'Expand Access',
    desc: 'Build schools in underserved communities ensuring every child has quality education access.',
  },
  {
    icon: Home,
    title: 'Improve Environments',
    desc: 'Create safe, modern spaces where students can thrive and feel proud of their schools.',
  },
  {
    icon: Users,
    title: 'Community Ownership',
    desc: 'Engage communities in every project, fostering deep ownership and lasting impact.',
  },
  {
    icon: BookOpen,
    title: 'Enhance Resources',
    desc: 'Provide books, computers, and materials to equip students for digital success.',
  },
  {
    icon: Heart,
    title: 'Promote Equality',
    desc: 'Ensure girls and boys have equal opportunities in safe, welcoming environments.',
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
    <section id="goals" className="section bg-slate-50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            Five Ambitious <span className="text-gradient">Goals</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Our roadmap for transforming education across Ethiopia.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {goals.map((goal) => {
            const Icon = goal.icon;
            return (
              <motion.div
                key={goal.title}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="group card hover:border-green-500 hover:shadow-lg"
              >
                <div className="w-10 h-10 rounded-lg bg-green-100 p-2 mb-4 group-hover:scale-110 transition-transform flex items-center justify-center">
                  <Icon size={20} className="text-green-600" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{goal.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{goal.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
