"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Menu, X, Heart } from "lucide-react";

const navLinks = [
  { label: "Our story", href: "#about" },
  { label: "What we do", href: "#what-we-do" },
  { label: "Approach", href: "#approach" },
  { label: "Goals", href: "#goals" },
  { label: "Impact", href: "#impact" },
];

export function Nav() {
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const triggerDonate = () => {
    window.dispatchEvent(new Event("open-donate-modal"));
    setMenuOpen(false);
  };

  return (
    <>
      {/* Full-width Transparent Centered Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
          scrolled
            ? "bg-[#FAF7F2]/80 backdrop-blur-md border-b border-[#163327]/5 py-3.5 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand Name (Left) */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 flex items-center justify-center">
              <Image
                src="/images/logo.png"
                alt="Yemisgana Logo"
                width={32}
                height={32}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className={`text-xs font-black uppercase tracking-wider leading-none transition-colors ${
                scrolled ? "text-[#163327]" : "text-white sm:text-[#163327] md:text-white"
              }`}>
                Yemisgana
              </span>
              <span className="text-[8px] font-bold text-[#B56C4D] tracking-widest uppercase mt-0.5">
                Charity Org
              </span>
            </div>
          </a>

          {/* Centered Navigation Links (Center) */}
          <div className="hidden sm:flex items-center gap-6 md:gap-8 lg:gap-10 select-none">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              const linkColor = scrolled 
                ? (isActive ? "#163327" : "rgba(22, 51, 39, 0.6)")
                : (isActive ? "#FAF7F2" : "rgba(250, 247, 242, 0.6)");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[10px] md:text-xs tracking-widest uppercase font-bold transition-colors relative py-1"
                  style={{ color: linkColor }}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveLine"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#CFA151] rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Action Button & Mobile Trigger (Right) */}
          <div className="flex items-center gap-3">
            <button
              onClick={triggerDonate}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#CFA151] hover:bg-[#163327] hover:text-[#FAF7F2] text-black font-semibold text-[10px] md:text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-sm hover:scale-105"
            >
              <Heart size={12} className="fill-current" />
              <span>Donate</span>
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              className={`sm:hidden p-1 cursor-pointer transition-colors ${
                scrolled ? "text-[#163327]" : "text-white"
              }`}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 sm:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute inset-y-0 right-0 w-full max-w-xs bg-[#FAF7F2] p-6 flex flex-col justify-between border-l border-[#163327]/10 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#163327]/5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <Image
                        src="/images/logo.png"
                        alt="Logo"
                        width={28}
                        height={28}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest text-[#163327]">
                      Yemisgana
                    </span>
                  </div>
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="p-1 text-[#163327]/80 hover:text-[#163327]"
                  >
                    <X size={18} />
                  </button>
                </div>

                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-xs tracking-widest uppercase font-bold text-[#163327]/60 hover:text-[#163327] transition-colors py-2"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#163327]/5">
                <button
                  onClick={triggerDonate}
                  className="w-full py-3.5 rounded-full bg-[#163327] text-[#FAF7F2] font-bold uppercase text-xs tracking-widest shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Heart size={14} className="fill-current" />
                  <span>Donate Now</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
