"use client";
import React from "react";
import { cn } from "@/lib/utils";

interface ShinyTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

export const ShinyText = ({
  text,
  disabled = false,
  speed = 5,
  className = "",
  ...props
}: ShinyTextProps) => {
  return (
    <span
      className={cn(
        "text-neutral-600/70 dark:text-neutral-400/70",
        !disabled &&
          "animate-shimmer bg-clip-text text-transparent bg-gradient-to-r from-transparent via-text-primary dark:via-white to-transparent bg-[length:200%_100%]",
        className
      )}
      style={{
        animationDuration: `${speed}s`,
      }}
      {...props}
    >
      {text}
    </span>
  );
};
