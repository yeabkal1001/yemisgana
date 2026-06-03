"use client";

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { TrendingUp, Users, Award, Globe } from 'lucide-react';

const stats = [
  { number: 25, label: 'Schools Built', icon: Award },
  { number: 7000, label: 'Students Reached', icon: Users },
  { number: 500, label: 'Teachers Trained', icon: TrendingUp },
  { number: 30, label: 'Communities', icon: Globe },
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
    <section id="impact" className="section bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            Our <span className="text-gradient">Impact</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Measurable results transforming education and lives across Ethiopia
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -4 }}
                className="card hover:border-green-500 hover:shadow-xl"
              >
                <div className="w-12 h-12 rounded-lg bg-green-100 p-2 mb-4 flex items-center justify-center">
                  <Icon size={24} className="text-green-600" />
                </div>
                <div className="mb-3">
                  <p className="text-4xl font-bold text-green-600">
                    <CountUp target={stat.number} />
                    {stat.number >= 1000 ? '' : stat.number === 25 ? '+' : '+'}
                  </p>
                </div>
                <p className="text-sm font-medium text-slate-600">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="card bg-gradient-to-br from-green-50 to-white hover:shadow-xl"
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Key Achievements</h3>
          <ul className="space-y-4">
            {[
              'Built 25+ modern schools with electricity, water, and sanitation',
              'Reached 7,000+ students with quality education access',
              'Trained 500+ teachers in modern teaching methodologies',
              'Engaged 30+ communities in sustainable development',
              'Created 100+ skilled local jobs through construction',
              'Established partnerships with government and NGOs',
            ].map((achievement, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-600 mt-2 flex-shrink-0" />
                <span className="text-slate-700">{achievement}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
