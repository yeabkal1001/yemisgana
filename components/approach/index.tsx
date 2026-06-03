"use client";

import { motion } from 'framer-motion';
import { Lightbulb, Wrench, TrendingUp } from 'lucide-react';

const pillars = [
  {
    icon: Lightbulb,
    title: 'Design & Plan',
    desc: 'Community assessments and stakeholder engagement to design culturally-appropriate schools.',
    number: '01',
  },
  {
    icon: Wrench,
    title: 'Build & Equip',
    desc: 'Quality construction with modern facilities, technology, and complete educational infrastructure.',
    number: '02',
  },
  {
    icon: TrendingUp,
    title: 'Train & Sustain',
    desc: 'Ongoing teacher training and community support for long-term educational excellence.',
    number: '03',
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function Approach() {
  return (
    <section id="approach" className="section bg-gradient-to-b from-slate-50 to-white">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="badge bg-purple-100 text-purple-900 inline-flex justify-center mb-6">
            <Wrench size={18} />
            <span>Our Methodology</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            Our Three-Pillar<br />
            <span className="text-gradient">Approach</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            We follow a proven, integrated methodology combining strategic planning, quality construction, and sustained capacity building for lasting impact.
          </p>
        </motion.div>

        {/* Pillars */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div key={pillar.title} variants={itemVariants}>
                <div className="relative">
                  {/* Number Badge */}
                  <div className="absolute -top-6 -left-6 w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {pillar.number}
                  </div>

                  {/* Card */}
                  <div className="bg-white rounded-2xl p-8 border border-slate-200 hover:border-green-500/30 hover:shadow-xl transition-all duration-300 pt-12">
                    <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                      <Icon size={28} className="text-green-600" />
                    </div>
                    <h3 className="text-2xl font-semibold text-slate-900 mb-4">{pillar.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Process Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 md:p-12 border border-green-200/50"
        >
          <h3 className="text-2xl font-semibold text-slate-900 mb-4">Why This Works</h3>
          <p className="text-slate-600 text-lg leading-relaxed">
            By combining strategic community-centered design, quality construction with modern facilities, and sustained teacher training, we create schools that endure and communities that thrive. This integrated methodology has enabled us to build 25+ schools with a 98% completion success rate.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
