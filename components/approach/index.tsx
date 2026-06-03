"use client";

import { motion } from 'framer-motion';
import { Users, Zap, Handshake, CheckCircle } from 'lucide-react';

const pillars = [
  {
    icon: Users,
    title: 'Community-First',
    desc: 'We work hand-in-hand with local leaders, parents, teachers—ensuring every project reflects authentic community needs and vision.',
    number: '01',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Sustainable Design',
    desc: 'Our construction methods focus on durability, local resources, and environmental responsibility—built to serve generations.',
    number: '02',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Handshake,
    title: 'Strategic Partnerships',
    desc: 'Collaborating with government, NGOs, and sponsors to build networks that amplify impact and ensure long-term success.',
    number: '03',
    color: 'from-gold to-orange-500',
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
    <section id="approach" className="section bg-white relative overflow-hidden">
      {/* Background accent - minimal */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent opacity-2 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24 max-w-3xl"
        >
          <motion.div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-text-primary font-bold text-sm">
              <span className="w-2 h-2 rounded-full bg-text-primary" />
              Our Approach
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-text-primary">
            Three Core <span className="text-accent">Pillars</span>
          </h2>
          <p className="text-base md:text-lg text-secondary leading-relaxed max-w-2xl">
            Three core pillars guide every decision and action we take to ensure meaningful, lasting transformation in every community we serve.
          </p>
        </motion.div>

        {/* Pillars */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                variants={itemVariants}
                className="group relative"
              >
                <div className="relative bg-white rounded-2xl p-8 border border-light-gray hover:border-accent transition-all duration-300 h-full flex flex-col overflow-hidden shadow-md hover:shadow-xl hover:translate-y-[-6px]">
                  {/* Accent top bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />

                  {/* Number Badge - Large and Bold */}
                  <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center text-4xl font-black text-accent">
                    {pillar.number}
                  </div>

                  {/* Icon - Lime Green Circle */}
                  <div className="w-14 h-14 rounded-full bg-accent text-text-primary p-3 mb-6 group-hover:scale-110 transition-transform relative z-10 flex items-center justify-center">
                    <Icon size={24} className="w-full h-full" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-text-primary mb-3 relative z-10">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary leading-relaxed flex-grow relative z-10 text-base">
                    {pillar.desc}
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
