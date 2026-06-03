"use client";

import { motion } from 'framer-motion';
import { Heart, Users, Share2, ArrowRight } from 'lucide-react';

const actions = [
  {
    icon: Heart,
    title: 'Support Our Mission',
    desc: 'Every donation funds construction, resources, and programs transforming lives.',
    cta: 'Donate Now',
    href: '#',
    featured: true,
  },
  {
    icon: Users,
    title: 'Volunteer Your Skills',
    desc: 'Join us on the ground in Ethiopia or remotely. We need builders, teachers, and changemakers.',
    cta: 'Get Involved',
    href: '#',
    featured: false,
  },
  {
    icon: Share2,
    title: 'Amplify Our Reach',
    desc: 'Share our mission with your network. Word-of-mouth builds the strongest foundation.',
    cta: 'Share Our Story',
    href: '#',
    featured: false,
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
    <section id="get-involved" className="section bg-slate-50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-slate-900">
            Make a <span className="text-gradient">Difference</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Whether through financial support, volunteer action, or advocacy, there are multiple ways to be part of this transformative journey.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.title}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className={`rounded-2xl p-8 transition-all duration-300 ${
                  action.featured
                    ? 'bg-gradient-to-br from-green-600 to-green-700 text-white shadow-xl'
                    : 'bg-white border border-slate-200 hover:border-green-500 hover:shadow-lg'
                }`}
              >
                <div className={`w-12 h-12 rounded-lg p-2 mb-6 flex items-center justify-center ${
                  action.featured ? 'bg-white/20' : 'bg-green-100'
                }`}>
                  <Icon size={24} className={action.featured ? 'text-white' : 'text-green-600'} />
                </div>

                <h3 className={`text-2xl font-bold mb-3 ${action.featured ? 'text-white' : 'text-slate-900'}`}>
                  {action.title}
                </h3>
                <p className={`mb-6 leading-relaxed ${action.featured ? 'text-white/90' : 'text-slate-600'}`}>
                  {action.desc}
                </p>

                <a
                  href={action.href}
                  className={`inline-flex items-center gap-2 font-semibold transition-all hover:gap-3 ${
                    action.featured
                      ? 'text-green-600 bg-white px-6 py-2 rounded-lg hover:bg-slate-100'
                      : 'text-green-600 hover:text-green-700'
                  }`}
                >
                  {action.cta}
                  <ArrowRight size={18} />
                </a>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="card bg-gradient-to-r from-slate-50 to-green-50 text-center hover:shadow-lg"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900">
            Questions? We&apos;d Love to Connect
          </h3>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Reach out to learn more about our programs, partnership opportunities, or how you can contribute to this mission.
          </p>
          <a
            href="mailto:contact@yemisgana.org"
            className="btn-primary inline-flex items-center gap-2 hover:shadow-xl"
          >
            Contact Us
            <ArrowRight size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
