"use client";

import { motion } from 'framer-motion';
import { Heart, Users, Share2, ArrowRight, Zap } from 'lucide-react';

const actions = [
  {
    icon: Heart,
    title: 'Support Our Mission',
    desc: 'Every donation directly funds construction, resources, and programs. Your gift transforms lives—one child at a time.',
    cta: 'Donate Now',
    href: '#',
    featured: true,
    color: 'from-coral to-red-500',
  },
  {
    icon: Users,
    title: 'Volunteer Your Skills',
    desc: 'Join our movement—on the ground in Ethiopia or remotely. We need builders, teachers, designers, and passionate changemakers.',
    cta: 'Get Involved',
    href: '#',
    featured: false,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Share2,
    title: 'Amplify Our Reach',
    desc: 'Share our mission with your network. Awareness and word-of-mouth build the strongest foundation for collective change.',
    cta: 'Share Our Story',
    href: '#',
    featured: false,
    color: 'from-purple-500 to-pink-500',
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function GetInvolved() {
  return (
    <section id="get-involved" className="section bg-white dark:bg-bg-primary relative overflow-hidden text-text-primary dark:text-white">
      {/* Subtle background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(179, 230, 0, 0.02) 2px,
            rgba(179, 230, 0, 0.02) 4px
          )`,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16 md:mb-24 max-w-3xl mx-auto"
        >
          <motion.div className="flex items-center justify-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-text-primary dark:text-primary font-bold text-sm">
              <span className="w-2 h-2 rounded-full bg-text-primary dark:bg-primary" />
              Join Us
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-text-primary dark:text-white">
            Make a Difference <br />
            <span className="text-accent">Start Today</span>
          </h2>
          <p className="text-base md:text-lg text-text-secondary dark:text-white/80 leading-relaxed max-w-2xl mx-auto">
            Whether through financial support, volunteer action, or advocacy, there are multiple ways to be part of this transformative journey.
          </p>
        </motion.div>

        {/* Action Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {actions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.title}
                variants={itemVariants}
                className="group relative"
              >
                <div className={`relative overflow-hidden rounded-2xl transition-all duration-300 h-full flex flex-col hover:shadow-lg hover:translate-y-[-4px] ${
                  action.featured
                    ? 'bg-accent text-text-primary dark:bg-accent dark:text-primary border border-accent shadow-lg'
                    : 'bg-white dark:bg-bg-secondary border border-light-gray dark:border-bg-tertiary hover:border-accent'
                }`}>
                  <div className="p-8 flex flex-col h-full relative z-10">
                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-full p-3 mb-6 group-hover:scale-110 transition-transform flex-shrink-0 flex items-center justify-center ${
                      action.featured
                        ? 'bg-text-primary/20'
                        : 'bg-accent text-text-primary'
                    }`}>
                      <Icon size={26} className={action.featured ? 'text-text-primary dark:text-primary' : 'w-full h-full'} />
                    </div>

                    {/* Content */}
                    <h3 className={`text-2xl font-bold mb-3 flex-shrink-0 ${
                      action.featured ? 'text-text-primary dark:text-primary' : 'text-text-primary dark:text-white'
                    }`}>
                      {action.title}
                    </h3>
                    <p className={`text-sm leading-relaxed flex-grow mb-6 ${
                      action.featured 
                        ? 'text-text-primary/80 dark:text-primary/80' 
                        : 'text-text-secondary dark:text-gray-300'
                    }`}>
                      {action.desc}
                    </p>

                    {/* CTA Button */}
                    <motion.a
                      href={action.href}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all w-fit ${
                        action.featured
                          ? 'bg-text-primary dark:bg-primary text-accent hover:opacity-90'
                          : 'bg-accent text-text-primary dark:text-primary hover:shadow-lg'
                      }`}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {action.cta}
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center bg-white dark:bg-bg-secondary rounded-2xl p-12 border border-light-gray dark:border-bg-tertiary shadow-lg"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-text-primary dark:text-white">
            Questions? We&apos;d Love to Connect
          </h3>
          <p className="text-text-secondary dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Reach out to learn more about our programs, partnership opportunities, or how you can contribute to this mission.
          </p>
          <motion.a
            href="mailto:contact@yemisgana.org"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-accent text-text-primary dark:text-primary font-bold hover:shadow-lg transition-all hover:translate-y-[-2px]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
