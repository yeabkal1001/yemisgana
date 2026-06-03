"use client";

import { motion } from 'framer-motion';
import { Heart, Users, Share2, ArrowRight } from 'lucide-react';

const actions = [
  {
    icon: Heart,
    title: 'Support Our Mission',
    desc: 'Every donation directly funds school construction, educational resources, and support programs that transform lives.',
    cta: 'Donate Now',
    href: '#',
    featured: true,
    color: 'from-red-500 to-rose-500',
  },
  {
    icon: Users,
    title: 'Volunteer Your Skills',
    desc: 'Join us on the ground in Ethiopia or contribute remotely. We need builders, teachers, mentors, and changemakers.',
    cta: 'Get Involved',
    href: '#',
    featured: false,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Share2,
    title: 'Amplify Our Reach',
    desc: 'Share our mission with your network. Word-of-mouth advocacy and support builds the strongest foundation.',
    cta: 'Share Our Story',
    href: '#',
    featured: false,
    color: 'from-green-500 to-emerald-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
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

export function GetInvolved() {
  return (
    <section id="get-involved" className="section bg-gradient-to-b from-white to-slate-50">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="badge bg-orange-100 text-orange-900 inline-flex justify-center mb-6">
            <Heart size={18} />
            <span>Join the Movement</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            Get Involved &<br />
            <span className="text-gradient">Make Impact</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Your support—financial, time, or talent—directly transforms educational opportunities for thousands of students in Ethiopia.
          </p>
        </motion.div>

        {/* Action Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.title}
                variants={itemVariants}
                whileHover={{ y: -12 }}
                className={`group relative overflow-hidden rounded-2xl ${action.featured ? 'md:col-span-1 md:row-span-2' : ''}`}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-10 transition-all duration-300`} />

                {/* Card */}
                <div className={`relative h-full bg-white border-2 ${action.featured ? 'border-green-500/50' : 'border-slate-200'} rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 flex flex-col`}>
                  {/* Featured Badge */}
                  {action.featured && (
                    <div className="absolute top-0 right-0 -m-3">
                      <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                        Featured
                      </div>
                    </div>
                  )}

                  {/* Icon */}
                  <div className={`bg-gradient-to-br ${action.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={32} />
                  </div>

                  {/* Title */}
                  <h3 className={`text-2xl font-bold mb-4 ${action.featured ? 'text-slate-900' : 'text-slate-900'}`}>
                    {action.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 leading-relaxed mb-8 flex-grow">
                    {action.desc}
                  </p>

                  {/* CTA Button */}
                  <motion.a
                    href={action.href}
                    className={`inline-flex items-center gap-2 font-semibold group/btn ${
                      action.featured
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg hover:shadow-lg'
                        : 'text-green-600 hover:text-green-700'
                    } transition-all duration-300`}
                    whileHover={{ x: 4 }}
                  >
                    {action.cta}
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </motion.a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Email Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 md:p-12 text-white text-center"
        >
          <h3 className="text-2xl font-semibold mb-4">Stay Updated</h3>
          <p className="text-white/80 mb-8">Get updates on our progress, stories of impact, and opportunities to contribute.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
