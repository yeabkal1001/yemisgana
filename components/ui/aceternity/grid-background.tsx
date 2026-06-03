"use client";
import React from "react";
import { cn } from "@/lib/utils";

interface GridBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  gridClassName?: string;
}

export const GridBackground = ({
  children,
  className,
  gridClassName,
  ...props
}: GridBackgroundProps) => {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-white dark:bg-bg-primary flex items-center justify-center",
        className
      )}
      {...props}
    >
      {/* Grid Pattern with Radial Gradient Mask */}
      <div
        className={cn(
          "absolute inset-0 h-full w-full bg-white dark:bg-bg-primary bg-[linear-gradient(to_right,#e8e6e1_1px,transparent_1px),linear-gradient(to_bottom,#e8e6e1_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#2a2a2a_1px,transparent_1px),linear-gradient(to_bottom,#2a2a2a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none",
          gridClassName
        )}
      />
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
};
