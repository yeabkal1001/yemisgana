"use client";

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Award, Users, TrendingUp, Globe } from 'lucide-react';

const stats = [
  { number: 25, suffix: '+', label: 'Schools Built', icon: Award },
  { number: 7000, suffix: '+', label: 'Students Reached', icon: Users },
  { number: 500, suffix: '+', label: 'Teachers Trained', icon: TrendingUp },
  { number: 30, suffix: '', label: 'Communities', icon: Globe },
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="badge bg-red-100 text-red-900 inline-flex justify-center mb-6">
            <Award size={18} />
            <span>Our Impact</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            Measurable<br />
            <span className="text-gradient">Results</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Real numbers showing the tangible impact of educational transformation across Ethiopia.
          </p>
        </motion.div>

        {/* Stats Grid + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Statistics */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05 }}
                    className="group"
                  >
                    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200 hover:border-green-500/30 hover:shadow-lg transition-all duration-300">
                      {/* Icon */}
                      <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                        <Icon size={24} className="text-green-600" />
                      </div>

                      {/* Number */}
                      <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                        <CountUp target={stat.number} /><span className="text-3xl">{stat.suffix}</span>
                      </div>

                      {/* Label */}
                      <p className="text-slate-600 font-medium">{stat.label}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/community-engagement.png"
              alt="Community impact and engagement"
              fill
              className="object-cover hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
          </motion.div>
        </div>

        {/* Impact Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 md:p-12 border border-green-200/50"
        >
          <h3 className="text-2xl font-semibold text-slate-900 mb-6">Beyond the Numbers</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Girls Educated',
                value: '3,500+',
                desc: 'Equal access and opportunities for girls in all our schools'
              },
              {
                title: 'Digital Access',
                value: '100%',
                desc: 'All schools equipped with technology and digital resources'
              },
              {
                title: 'Teacher Quality',
                value: '98%',
                desc: 'Trained educators using modern pedagogical methods'
              }
            ].map((item) => (
              <div key={item.title}>
                <p className="text-slate-600 text-sm font-medium mb-2">{item.title}</p>
                <p className="text-3xl font-bold text-green-600 mb-2">{item.value}</p>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
