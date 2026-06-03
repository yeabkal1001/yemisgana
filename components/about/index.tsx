"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Zap, Users, Target } from 'lucide-react';

const values = [
  { icon: Award, title: 'Integrity', desc: 'Honesty and transparency in every action.' },
  { icon: Users, title: 'Community', desc: 'Working together with local partners.' },
  { icon: Zap, title: 'Impact', desc: 'Measurable change that lasts generations.' },
  { icon: Target, title: 'Sustainability', desc: 'Long-term solutions for growth.' },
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
    <section id="about" className="section bg-white">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="badge inline-flex mb-6">
            <Award size={18} className="text-green-600" />
            <span>Our Story</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            A Journey of <span className="text-gradient">Impact</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
            From a bold vision to transform education in rural Ethiopia, Yemisgana has grown into a beacon of hope, building not just schools but futures and opportunities for thousands of young lives.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Timeline */}
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {timeline.map((item) => (
              <motion.div key={item.year} variants={itemVariants} className="relative pl-8 pb-8 last:pb-0">
                <div className="absolute left-0 top-0 w-4 h-4 rounded-full border-2 border-green-600 bg-green-500" />
                <div className="absolute left-2 top-4 bottom-0 w-0.5 bg-slate-200" />
                <p className="text-2xl font-bold text-green-600">{item.year}</p>
                <p className="text-lg font-semibold text-slate-900">{item.milestone}</p>
                <p className="text-slate-600 mt-1">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-96 md:h-full min-h-[450px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/hero-bg.png"
              alt="Our journey"
              fill
              className="object-cover hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-serif font-bold mb-12 text-slate-900">
            Our Core <span className="text-gradient">Values</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  variants={itemVariants}
                  className="card group hover:border-green-500"
                >
                  <Icon
                    size={32}
                    className="mb-4 text-green-600 transition-transform group-hover:scale-110"
                  />
                  <h4 className="text-lg font-semibold text-slate-900 mb-2">{value.title}</h4>
                  <p className="text-slate-600">{value.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
