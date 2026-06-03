"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState, useRef } from "react";

interface InfiniteMovingCardsProps {
  items: {
    quote: string;
    name: string;
    title: string;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: InfiniteMovingCardsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    addAnimation();
  }, []);

  const [start, setStart] = useState(false);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards"
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse"
        );
      }
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex min-w-full shrink-0 gap-6 py-4 w-max flex-nowrap",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
        style={{
          animation: start
            ? `scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite`
            : "none",
        }}
      >
        {items.map((item, idx) => (
          <li
            className="w-[300px] max-w-full relative rounded-2xl border border-light-gray/40 dark:border-neutral-800/40 px-6 py-6 md:w-[450px] bg-white dark:bg-bg-secondary flex-shrink-0 shadow-sm"
            key={item.name + idx}
          >
            {/* Visual Quote Icon Background ornament */}
            <span className="absolute top-4 right-4 text-7xl font-serif text-accent/10 dark:text-accent/5 pointer-events-none select-none">
              &ldquo;
            </span>
            <div className="relative z-10 flex flex-col justify-between h-full gap-4">
              <span className="text-sm font-semibold text-text-secondary dark:text-neutral-300 leading-relaxed italic">
                &ldquo;{item.quote}&rdquo;
              </span>
              <div className="flex flex-col gap-0.5 mt-2 border-t border-light-gray/30 dark:border-neutral-800/30 pt-3">
                <span className="text-xs font-black text-text-primary dark:text-white uppercase tracking-wider">
                  {item.name}
                </span>
                <span className="text-[10px] font-bold text-accent-dark dark:text-accent uppercase tracking-widest">
                  {item.title}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      
      {/* Injecting scroll keyframe directly to avoid editing config files unnecessarily */}
      <style jsx global>{`
        @keyframes scroll {
          to {
            transform: translate(calc(-50% - 12px));
          }
        }
      `}</style>
    </div>
  );
};
