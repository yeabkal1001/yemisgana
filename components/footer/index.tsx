"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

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
    <footer className="bg-color-dark text-color-text-white relative overflow-hidden">
      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16 pb-16 border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="col-span-1 md:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-light))',
                }}
              >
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
            <p className="text-sm opacity-70">Building schools and futures in Ethiopia</p>
            <div className="flex gap-3 mt-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    aria-label={link.label}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                    >
                      {link.label}
                    </a>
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
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <a href="mailto:info@yemisgana.org" className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
                <Mail size={16} />
                <span>info@yemisgana.org</span>
              </a>
              <div className="flex items-start gap-2 opacity-70">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>Gurage Zone, Ethiopia</span>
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
          className="flex flex-col md:flex-row items-center justify-between text-sm opacity-70"
        >
          <p>&copy; 2024 Yemisgana Charity Organization. All rights reserved.</p>
          <p>Transforming education, one school at a time.</p>
        </motion.div>
      </div>
    </footer>
  );
}
