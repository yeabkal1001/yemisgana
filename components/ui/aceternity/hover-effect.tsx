"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

interface HoverEffectProps {
  items: {
    title: string;
    description: string;
    icon?: React.ComponentType<any>;
    number?: string;
    highlight?: string;
  }[];
  className?: string;
  cardClassName?: string;
}

export const HoverEffect = ({
  items,
  className,
  cardClassName,
}: HoverEffectProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 py-10",
        className
      )}
    >
      {items.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title + idx}
            className="relative group block p-2 h-full w-full"
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <AnimatePresence>
              {hoveredIndex === idx && (
                <motion.span
                  className="absolute inset-0 h-full w-full bg-accent/10 dark:bg-accent/5 block rounded-3xl"
                  layoutId="hoverBackground"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: { duration: 0.15 },
                  }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.15, delay: 0.1 },
                  }}
                />
              )}
            </AnimatePresence>
            <div
              className={cn(
                "rounded-2xl h-full w-full p-6 overflow-hidden bg-white dark:bg-bg-secondary border border-light-gray/40 dark:border-neutral-800/40 group-hover:border-accent/40 dark:group-hover:border-accent/40 relative z-20 transition-all duration-300",
                cardClassName
              )}
            >
              <div className="relative z-50">
                {/* Optional Number Indicator */}
                {item.number && (
                  <span className="absolute top-0 right-0 text-3xl font-black text-text-light/10 dark:text-neutral-800/20 group-hover:text-accent/15 transition-colors">
                    {item.number}
                  </span>
                )}

                {/* Icon display if provided */}
                {Icon && (
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent-dark dark:text-accent p-2.5 mb-5 flex items-center justify-center group-hover:scale-105 transition-transform shadow-sm">
                    <Icon className="w-full h-full stroke-[2.5]" />
                  </div>
                )}

                <h4 className="text-base font-black text-text-primary dark:text-white tracking-tight mb-2 uppercase">
                  {item.title}
                </h4>
                <p className="text-xs font-semibold text-text-secondary dark:text-neutral-300 leading-relaxed">
                  {item.description}
                </p>

                {item.highlight && (
                  <span className="inline-block mt-4 text-[10px] font-extrabold uppercase tracking-widest text-accent-dark dark:text-accent">
                    {item.highlight}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
