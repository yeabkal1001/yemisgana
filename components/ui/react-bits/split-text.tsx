"use client";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface SplitTextProps extends Omit<HTMLMotionProps<"span">, "children"> {
  text: string;
  className?: string;
  delay?: number;
  animateOnInView?: boolean;
}

export const SplitText = ({
  text,
  className = "",
  delay = 0.02,
  animateOnInView = true,
  ...props
}: SplitTextProps) => {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: delay, delayChildren: 0.05 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 15,
        stiffness: 120,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring" as const,
        damping: 15,
        stiffness: 120,
      },
    },
  };

  return (
    <motion.span
      style={{ display: "inline-flex", flexWrap: "wrap", rowGap: "0.2em" }}
      variants={container}
      initial="hidden"
      whileInView={animateOnInView ? "visible" : undefined}
      animate={!animateOnInView ? "visible" : undefined}
      viewport={animateOnInView ? { once: true, margin: "-100px" } : undefined}
      className={cn("inline-block", className)}
      {...props}
    >
      {words.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="inline-flex"
          style={{ marginRight: "0.25em" }}
        >
          {word.split("").map((letter, letterIndex) => (
            <motion.span
              variants={child}
              key={letterIndex}
              className="inline-block"
              style={{ display: "inline-block" }}
            >
              {letter}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.span>
  );
};
