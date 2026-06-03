"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Facebook, Twitter, Linkedin, Instagram, ArrowUp } from 'lucide-react';

const footerLinks = {
  Organization: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Approach', href: '#approach' },
    { label: 'Impact Stories', href: '#impact' },
    { label: 'Careers', href: '#careers' },
  ],
  Resources: [
    { label: 'Annual Reports', href: '#reports' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Terms of Use', href: '#terms' },
    { label: 'Transparency', href: '#transparency' },
    { label: 'Audits', href: '#audits' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#facebook', label: 'Facebook' },
  { icon: Twitter, href: '#twitter', label: 'Twitter' },
  { icon: Linkedin, href: '#linkedin', label: 'LinkedIn' },
  { icon: Instagram, href: '#instagram', label: 'Instagram' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-600/5 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-600/5 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="section-container relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 py-16 mb-12 pb-12 border-b border-slate-700">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg">
                <Image
                  src="/images/logo.png"
                  alt="Yemisgana"
                  width={48}
                  height={48}
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold">Yemisgana</h3>
                <p className="text-xs text-white/60">Education Initiative</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Building schools, transforming futures, and empowering communities across Ethiopia.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-green-600 flex items-center justify-center transition-colors duration-300"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Columns */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="grid grid-cols-3 gap-8">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h4 className="text-sm font-semibold uppercase tracking-wide mb-6 text-white">
                    {category}
                  </h4>
                  <ul className="space-y-3">
                    {links.map((link) => (
                      <motion.li key={link.label} variants={itemVariants}>
                        <a
                          href={link.href}
                          className="text-white/70 hover:text-white text-sm transition-colors duration-300"
                        >
                          {link.label}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <h4 className="text-sm font-semibold uppercase tracking-wide mb-6 text-white">
              Contact
            </h4>
            <div className="space-y-4">
              <a href="mailto:hello@yemisgana.org" className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group">
                <Mail size={18} className="mt-0.5 flex-shrink-0 text-green-500 group-hover:text-green-400" />
                <span className="text-sm">hello@yemisgana.org</span>
              </a>
              <a href="tel:+251911234567" className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group">
                <Phone size={18} className="mt-0.5 flex-shrink-0 text-green-500 group-hover:text-green-400" />
                <span className="text-sm">+251 911 234 567</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-green-500" />
                <div className="text-sm text-white/70">
                  <p>Addis Ababa, Ethiopia</p>
                  <p>Gurage Zone</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="py-8 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} Yemisgana Initiative. All rights reserved.
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-lg bg-green-600 hover:bg-green-500 flex items-center justify-center transition-colors duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
}
