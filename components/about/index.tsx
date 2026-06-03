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
    <section id="about" className="section bg-slate-50">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center max-w-3xl mx-auto"
        >
          <div className="badge inline-flex mb-6 justify-center">
            <Award size={18} className="text-green-600" />
            <span>Our Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            Building Schools,<br />
            <span className="text-gradient">Transforming Communities</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            From a bold vision to transform education in rural Ethiopia, Yemisgana has grown into a beacon of hope. We&apos;ve built 25+ schools, reaching 7,000+ students and creating lasting opportunities for entire communities.
          </p>
        </motion.div>

        {/* Timeline + Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Timeline */}
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {timeline.map((item, idx) => (
              <motion.div key={item.year} variants={itemVariants} className="relative pl-10 pb-12 last:pb-0">
                <div className="absolute left-0 top-2 w-5 h-5 rounded-full border-3 border-green-600 bg-white" />
                {idx < timeline.length - 1 && (
                  <div className="absolute left-2 top-10 bottom-0 w-1 bg-gradient-to-b from-green-600 to-transparent" />
                )}
                <p className="text-2xl font-bold text-green-600">{item.year}</p>
                <p className="text-xl font-semibold text-slate-900 mt-2">{item.milestone}</p>
                <p className="text-slate-600 mt-2 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg col-span-1 row-span-2">
              <Image
                src="/images/school-building.png"
                alt="School building"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="relative h-32 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/teacher-students.png"
                alt="Teacher with students"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="relative h-32 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/impact-students.png"
                alt="Happy students"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="pt-12 border-t border-slate-200"
        >
          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-slate-900 text-center">
            Core <span className="text-gradient">Values</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg border border-slate-100 transition-all duration-300"
                >
                  <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Icon size={24} className="text-green-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-900 mb-2">{value.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{value.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
