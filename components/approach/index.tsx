"use client";

import { motion } from 'framer-motion';
import { Users, Leaf, Handshake } from 'lucide-react';

const pillars = [
  {
    icon: Users,
    title: 'Community-First',
    desc: 'Working hand-in-hand with local leaders, parents, and teachers.',
    number: '01',
  },
  {
    icon: Leaf,
    title: 'Sustainable Design',
    desc: 'Durable construction using local resources and environmental responsibility.',
    number: '02',
  },
  {
    icon: Handshake,
    title: 'Strategic Partnerships',
    desc: 'Collaborating with government, NGOs, and sponsors for amplified impact.',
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
    <section id="approach" className="section bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            Our <span className="text-gradient">Approach</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We transform education through community-driven, sustainable, and strategic solutions
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="group card hover:border-green-500 hover:shadow-xl relative"
              >
                <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-3xl font-bold text-green-600 shadow-lg">
                  {pillar.number}
                </div>

                <div className="w-12 h-12 rounded-lg bg-green-100 p-2 mb-6 group-hover:scale-110 transition-transform flex items-center justify-center">
                  <Icon size={24} className="text-green-600" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-3 pr-12">{pillar.title}</h3>
                <p className="text-slate-600 leading-relaxed">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
