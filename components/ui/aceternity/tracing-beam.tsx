"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useTransform,
  useScroll,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

export const TracingBeam = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setSvgHeight(contentRef.current.offsetHeight);
    }
  }, [children]);

  // Adjust for window resizing
  useEffect(() => {
    const handleResize = () => {
      if (contentRef.current) {
        setSvgHeight(contentRef.current.offsetHeight);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const y1 = useTransform(scrollYProgress, [0, 0.8], [50, svgHeight - 50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, svgHeight - 50]);

  const y1Spring = useSpring(y1, {
    stiffness: 80,
    damping: 20,
  });
  const y2Spring = useSpring(y2, {
    stiffness: 80,
    damping: 20,
  });

  return (
    <motion.div
      ref={ref}
      className={cn("relative w-full max-w-6xl mx-auto flex flex-row", className)}
    >
      <div className="absolute -left-4 md:-left-16 top-3 select-none pointer-events-none">
        <motion.div
          transition={{
            duration: 0.2,
            delay: 0.5,
          }}
          className="relative w-4 h-full"
          style={{
            height: svgHeight ? `${svgHeight}px` : "100%",
          }}
        >
          <svg
            viewBox={`0 0 20 ${svgHeight}`}
            width="20"
            height={svgHeight}
            className="block"
            aria-hidden="true"
          >
            <path
              d={`M 10 0 V ${svgHeight}`}
              fill="none"
              stroke="#e8e6e1"
              strokeWidth="2"
            />
            <motion.path
              d={`M 10 0 V ${svgHeight}`}
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              style={{
                strokeDasharray: svgHeight,
                strokeDashoffset: useTransform(
                  scrollYProgress,
                  [0, 1],
                  [svgHeight, 0]
                ),
              }}
            />
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b3e600" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#b3e600" />
                <stop offset="100%" stopColor="#8fb900" />
              </linearGradient>
            </defs>
          </svg>
          <motion.div
            style={{
              top: y2Spring,
            }}
            className="absolute left-[3px] w-3.5 h-3.5 rounded-full bg-accent border-2 border-primary shadow-md"
          />
        </motion.div>
      </div>
      <div ref={contentRef} className="w-full pl-4 md:pl-0">
        {children}
      </div>
    </motion.div>
  );
};
