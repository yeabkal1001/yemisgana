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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="badge bg-cyan-100 text-cyan-900 inline-flex justify-center mb-6">
            <GraduationCap size={18} />
            <span>Our Ambitions</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            Five Ambitious<br />
            <span className="text-gradient">Goals</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Our strategic vision for transforming education in Ethiopia through measurable, community-centered outcomes.
          </p>
        </motion.div>

        {/* Goals Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {goals.map((goal, index) => {
            const Icon = goal.icon;
            return (
              <motion.div
                key={goal.title}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-xl p-6 border border-slate-200 hover:border-green-500/30 hover:shadow-lg transition-all duration-300"
              >
                {/* Number */}
                <div className="text-5xl font-bold text-green-100 mb-4">{String(index + 1).padStart(2, '0')}</div>

                {/* Icon */}
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-green-600" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-slate-900 mb-3">{goal.title}</h3>

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed">{goal.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
