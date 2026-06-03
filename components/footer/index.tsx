"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const footerLinks = {
  Company: [
    { label: 'About', href: '#about' },
    { label: 'Impact', href: '#impact' },
    { label: 'Blog', href: '#blog' },
  ],
  Resources: [
    { label: 'Reports', href: '#reports' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
  Legal: [
    { label: 'Privacy', href: '#privacy' },
    { label: 'Terms', href: '#terms' },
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
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16 pb-16 border-b border-slate-700">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-gradient-to-br from-green-500 to-green-600">
                <Image
                  src="/images/logo.png"
                  alt="Yemisgana"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-bold">Yemisgana</h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Building safe, modern schools in Ethiopia's Gurage Zone. Every school we build transforms lives and communities.
            </p>
            <div className="flex items-center gap-3 mt-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1 }}
                  className="w-9 h-9 rounded-lg bg-slate-700 hover:bg-green-600 flex items-center justify-center transition-colors"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xs font-bold mb-4 uppercase tracking-widest">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-green-400 transition-colors"
                      whileHover={{ x: 2 }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xs font-bold mb-4 uppercase tracking-widest">Contact</h4>
            <ul className="space-y-3">
              <li>
                <motion.a
                  href="mailto:info@yemisgana.org"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-green-400 transition-colors"
                  whileHover={{ x: 2 }}
                >
                  <Mail size={16} className="flex-shrink-0" />
                  info@yemisgana.org
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="tel:+251911223344"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-green-400 transition-colors"
                  whileHover={{ x: 2 }}
                >
                  <Phone size={16} className="flex-shrink-0" />
                  +251 (0)9 1122 3344
                </motion.a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-slate-400">
                  <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                  Addis Ababa, Ethiopia
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-xs text-slate-500 text-center"
        >
          &copy; {new Date().getFullYear()} Yemisgana. All rights reserved. Built with care for education in Ethiopia.
        </motion.p>
      </div>
    </footer>
  );
}
