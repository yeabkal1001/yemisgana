"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const footerLinks = {
  Organization: [
    { label: "Our story", href: "#about" },
    { label: "What we do", href: "#what-we-do" },
    { label: "Approach", href: "#approach" },
    { label: "Goals", href: "#goals" },
  ],
  Resources: [
    { label: "Impact Reports", href: "#impact" },
    { label: "Get Involved", href: "#get-involved" },
    { label: "FAQ", href: "#" },
    { label: "Contact", href: "mailto:info@yemisgana.org" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "501(c)(3) Status", href: "#" },
    { label: "Transparency", href: "#" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="bg-[#163327] text-[#FAF7F2] relative overflow-hidden w-full flex flex-col items-center">
      {/* Subtle line background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(250, 247, 242, 0.1) 2px,
            rgba(250, 247, 242, 0.1) 4px
          )`,
        }}
      />

      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 border-b border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2 flex flex-col gap-6"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl overflow-hidden bg-[#CFA151] flex items-center justify-center border border-white/5">
                  <Image
                    src="/images/logo.png"
                    alt="Yemisgana Logo"
                    width={36}
                    height={36}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <div>
                  <p className="text-sm font-black text-[#FAF7F2] tracking-wider uppercase leading-none">
                    Yemisgana
                  </p>
                  <p className="text-[10px] text-[#CFA151] tracking-widest uppercase mt-0.5">
                    Charity Org
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#FAF7F2]/75 leading-relaxed max-w-xs font-light">
                Building safe, modern schools in Ethiopia&apos;s Gurage Zone. Every school we build transforms lives and communities.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <motion.a
                  href="mailto:info@yemisgana.org"
                  className="flex items-center gap-3 text-xs sm:text-sm text-[#FAF7F2]/75 hover:text-[#CFA151] transition-colors font-light"
                  whileHover={{ x: 4 }}
                >
                  <Mail size={15} className="flex-shrink-0" />
                  info@yemisgana.org
                </motion.a>
                <motion.a
                  href="tel:+251911223344"
                  className="flex items-center gap-3 text-xs sm:text-sm text-[#FAF7F2]/75 hover:text-[#CFA151] transition-colors font-light"
                  whileHover={{ x: 4 }}
                >
                  <Phone size={15} className="flex-shrink-0" />
                  +251 (0)9 1122 3344
                </motion.a>
                <motion.a
                  href="#"
                  className="flex items-center gap-3 text-xs sm:text-sm text-[#FAF7F2]/75 hover:text-[#CFA151] transition-colors font-light"
                  whileHover={{ x: 4 }}
                >
                  <MapPin size={15} className="flex-shrink-0" />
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
                className="flex flex-col gap-4"
              >
                <h4 className="text-[10px] font-black text-[#FAF7F2] uppercase tracking-widest">
                  {column[0]}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {column[1].map((link, idx) => (
                    <li key={link.label}>
                      <motion.a
                        href={link.href}
                        className="text-xs sm:text-sm text-[#FAF7F2]/75 hover:text-[#CFA151] transition-colors font-light"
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
            className="text-[10px] sm:text-xs text-[#FAF7F2]/50 font-light"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            &copy; {new Date().getFullYear()} Yemisgana Charity Organization. All rights reserved.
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
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#FAF7F2]/65 hover:bg-[#CFA151] hover:text-black transition-colors"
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
                  <Icon size={14} />
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
