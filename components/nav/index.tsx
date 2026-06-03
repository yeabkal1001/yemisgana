"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu, Moon, Sun } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "What We Do", href: "#what-we-do" },
  { label: "Approach", href: "#approach" },
  { label: "Goals", href: "#goals" },
  { label: "Impact", href: "#impact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark";
    setDarkMode(isDark);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    document.documentElement.setAttribute("data-theme", newDarkMode ? "dark" : "light");
    localStorage.setItem("theme", newDarkMode ? "dark" : "light");
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const scrollPosition = y + window.innerHeight / 3;
      const sections = navLinks.map(link => {
        const el = document.querySelector(link.href);
        if (!el) return null;
        return {
          id: link.href,
          top: el.getBoundingClientRect().top + y,
          bottom: el.getBoundingClientRect().bottom + y
        };
      }).filter(Boolean) as { id: string; top: number; bottom: number }[];

      const currentSection = sections.find(section => {
        return scrollPosition >= section.top && scrollPosition < section.bottom;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      } else if (y < 200) {
        setActiveSection("");
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 backdrop-blur-xl ${
          scrolled
            ? "bg-white/80 shadow-xl border-b border-blue-100/40"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-2.5 group flex-shrink-0"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-gradient-to-br from-emerald-600 to-blue-600 flex items-center justify-center shadow-lg">
              <Image
                src="/images/logo.png"
                alt="Yemisgana"
                width={40}
                height={40}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-bold text-text-primary leading-tight tracking-widest">YEMISGANA</p>
              <p className="text-xs text-accent">Initiative</p>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link, idx) => {
              const isActive = activeSection === link.href;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  className={`text-xs font-semibold uppercase letter-spacing transition-colors duration-200 relative ${
                    isActive
                      ? "text-emerald-600"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {link.label}
                  <motion.div
                    className="absolute bottom-[-8px] left-0 h-1 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: isActive ? "100%" : "0%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <motion.a
              href="#get-involved"
              className="hidden sm:block px-5 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-700 text-white text-xs font-semibold hover:shadow-lg hover:shadow-emerald-500/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Involved
            </motion.a>

            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className="p-2 rounded-md hover:bg-light-gray text-text-primary transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>

            <motion.button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden p-2 rounded-md hover:bg-light-gray text-text-primary transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
            className="fixed inset-y-0 right-0 w-full max-w-sm z-50 bg-white/95 backdrop-blur-xl shadow-2xl"
          >
            {/* Menu Header */}
            <div className="p-5 border-b border-beige flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-600 to-blue-600 flex items-center justify-center">
                  <Image
                    src="/images/logo.png"
                    alt="Yemisgana"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-primary">YEMISGANA</p>
                  <p className="text-xs text-taupe">Education</p>
                </div>
              </div>
              <motion.button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-md hover:bg-beige"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={20} className="text-primary" />
              </motion.button>
            </div>

            {/* Menu Links */}
            <nav className="px-4 py-6 space-y-1">
              {[...navLinks, { label: "Support Us", href: "#get-involved" }].map((link, idx) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.06, type: "spring", damping: 20 }}
                  className="block px-4 py-3 rounded-lg text-sm font-medium text-text-secondary hover:bg-blue-50 hover:text-emerald-600 transition-colors uppercase"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Mobile CTA */}
            <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-blue-100/40 bg-white/50 backdrop-blur-xl">
              <motion.a
                href="#get-involved"
                onClick={() => setMenuOpen(false)}
                className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-lg text-xs"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Involved
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Spacing */}
      <div className="h-16" />
    </>
  );
}
