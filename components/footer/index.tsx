"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const footerLinks = {
  Company: [
    { label: 'About', href: '#about' },
    { label: 'Impact', href: '#impact' },
    { label: 'Team', href: '#team' },
    { label: 'Careers', href: '#careers' },
  ],
  Resources: [
    { label: 'Blog', href: '#blog' },
    { label: 'Reports', href: '#reports' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
  Legal: [
    { label: 'Privacy', href: '#privacy' },
    { label: 'Terms', href: '#terms' },
    { label: '501(c)(3)', href: '#nonprofit' },
    { label: 'Transparency', href: '#transparency' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#facebook', label: 'Facebook' },
  { icon: Twitter, href: '#twitter', label: 'Twitter' },
  { icon: Linkedin, href: '#linkedin', label: 'LinkedIn' },
  { icon: Instagram, href: '#instagram', label: 'Instagram' },
];

export function Footer() {
  return (
    <footer className="bg-text-primary dark:bg-bg-primary text-text-primary dark:text-white relative overflow-hidden">
      {/* Subtle pattern background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-10"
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
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 border-b border-light-gray dark:border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">

            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-md bg-accent flex items-center justify-center">
                  <Image
                    src="/images/logo.png"
                    alt="Yemisgana"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-text-primary dark:text-white tracking-wider">YEMISGANA</p>
                  <p className="text-xs text-accent dark:text-accent">Education</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary dark:text-white/70 leading-relaxed mt-4 max-w-xs">
                Building safe, modern schools in Ethiopia&apos;s Gurage Zone. Every school we build transforms lives and communities.
              </p>

              {/* Contact Info */}
              <div className="mt-8 space-y-3">
                <motion.a
                  href="mailto:info@yemisgana.org"
                  className="flex items-center gap-3 text-sm text-text-secondary dark:text-white/70 hover:text-accent transition-colors"
                  whileHover={{ x: 4 }}
                >
                  <Mail size={16} className="flex-shrink-0" />
                  info@yemisgana.org
                </motion.a>
                <motion.a
                  href="tel:+251911223344"
                  className="flex items-center gap-3 text-sm text-text-secondary dark:text-white/70 hover:text-accent transition-colors"
                  whileHover={{ x: 4 }}
                >
                  <Phone size={16} className="flex-shrink-0" />
                  +251 (0)9 1122 3344
                </motion.a>
                <motion.a
                  href="#"
                  className="flex items-center gap-3 text-sm text-text-secondary dark:text-white/70 hover:text-accent transition-colors"
                  whileHover={{ x: 4 }}
                >
                  <MapPin size={16} className="flex-shrink-0" />
                  Addis Ababa, Ethiopia
                </motion.a>
              </div>
            </motion.div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map((column, colIdx) => (
              <motion.div
                key={column[0]}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: colIdx * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="text-xs font-bold text-text-primary dark:text-white mb-4 uppercase tracking-widest">
                  {column[0]}
                </h4>
                <ul className="space-y-2.5">
                  {column[1].map((link, idx) => (
                    <li key={link.label}>
                      <motion.a
                        href={link.href}
                        className="text-sm text-text-secondary dark:text-white/70 hover:text-accent transition-colors"
                        whileHover={{ x: 4 }}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{
                          delay: colIdx * 0.1 + idx * 0.05,
                          duration: 0.4,
                        }}
                        viewport={{ once: true }}
                      >
                        {link.label}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <motion.p
            className="text-xs text-text-secondary dark:text-white/60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            &copy; {new Date().getFullYear()} Yemisgana. All rights reserved.
          </motion.p>

          {/* Social Links */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((social, idx) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-md bg-light-gray dark:bg-white/10 flex items-center justify-center text-text-primary dark:text-white/70 hover:bg-accent hover:text-text-primary dark:hover:text-primary transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: idx * 0.08,
                    duration: 0.4,
                  }}
                  viewport={{ once: true }}
                >
                  <Icon size={16} />
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
