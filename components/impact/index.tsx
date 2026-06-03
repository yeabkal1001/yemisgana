"use client";

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { TrendingUp, Users, Award, Zap } from 'lucide-react';

const stats = [
  { number: 25, label: 'Schools Built', icon: Award, accent: 'from-emerald-500 to-cyan-500' },
  { number: 7000, label: 'Students Reached', icon: Users, accent: 'from-blue-500 to-purple-500' },
  { number: 500, label: 'Teachers Trained', icon: TrendingUp, accent: 'from-gold to-orange-500' },
  { number: 30, label: 'Communities', icon: Zap, accent: 'from-coral to-pink-500' },
];

const progressItems = [
  { label: 'Educational Access', value: 92 },
  { label: 'Infrastructure Quality', value: 88 },
  { label: 'Teacher Development', value: 85 },
  { label: 'Community Engagement', value: 94 },
];

function CountUp({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [inView, target]);

  return <span ref={ref}>{target >= 1000 ? count.toLocaleString() : count}</span>;
}

export function Impact() {
  return (
    <section id="impact" className="section bg-gradient-to-br from-white via-blue-50/40 to-emerald-50/40 text-text-primary relative overflow-hidden">
      {/* Animated gradient backgrounds */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-300 to-blue-300 opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-300 to-emerald-300 opacity-10 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24 max-w-3xl"
        >
          <motion.div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              Real Impact
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-text-primary">
            Transforming Lives <br />
            <span className="text-emerald-600">by the Numbers</span>
          </h2>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-2xl">
            Our impact is measured not just in schools built, but in lives changed, potential unleashed, and futures transformed across Ethiopia&apos;s Gurage Zone.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true, margin: '-100px' }}
                className="relative group"
              >
                {/* Card with gradient */}
                <div className={`relative bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-8 border border-blue-100/50 hover:border-emerald-400/50 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 hover:scale-105`}>
                  {/* Gradient accent top bar */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-t-2xl" />

                  {/* Icon - Modern gradient */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-100 to-blue-100 p-4 mb-6 group-hover:scale-110 transition-transform flex items-center justify-center shadow-lg`}>
                    <Icon size={24} className="text-emerald-600 w-full h-full" />
                  </div>

                  {/* Number */}
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-4xl md:text-5xl font-bold text-emerald-600">
                      <CountUp target={stat.number} />
                    </span>
                    <span className="text-xl font-bold text-emerald-600">+</span>
                  </div>

                  {/* Label */}
                  <p className="text-sm font-medium text-text-secondary">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Impact Story with Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20 items-center">
          {/* Left Image */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, margin: '-100px' }}
                className="relative h-96 md:h-full min-h-[400px]"
              >
                <div className="relative h-full rounded-3xl overflow-hidden shadow-2xl group">
                  <Image
                    src="/images/hero-bg.png"
                    alt="Impact story"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 via-transparent to-transparent" />
                </div>
              </motion.div>

          {/* Right Progress Bars */}
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1, delayChildren: 0.2 },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-col gap-8"
          >
            <h3 className="text-3xl font-serif font-bold text-text-primary">
              Our <span className="text-emerald-600">Commitment</span>
            </h3>

            {progressItems.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true, margin: '-100px' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <label className="text-lg font-semibold text-text-primary">
                    {item.label}
                  </label>
                  <span className="text-2xl font-bold text-emerald-600">
                    {item.value}%
                  </span>
                </div>
                {/* Progress Bar */}
                <div className="w-full h-3 bg-blue-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-500 to-blue-600 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.value}%` }}
                    transition={{ duration: 1.5, delay: idx * 0.1 }}
                    viewport={{ once: true, margin: '-100px' }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Key Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-8 md:p-12 border border-blue-100/50 shadow-lg"
        >
          <h3 className="text-2xl font-serif font-bold mb-8 text-text-primary">
            Key <span className="text-emerald-600">Achievements</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { emoji: '🏫', text: '25+ educational institutions constructed with modern facilities' },
              { emoji: '👨‍🎓', text: '500+ local teachers trained in modern teaching methodologies' },
              { emoji: '📚', text: '7,000+ students with access to quality education' },
            ].map((achievement, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true, margin: '-100px' }}
                className="flex gap-4"
              >
                <span className="text-3xl flex-shrink-0">{achievement.emoji}</span>
                <p className="text-text-secondary leading-relaxed">
                  {achievement.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
