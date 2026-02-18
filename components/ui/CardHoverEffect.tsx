'use client'

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React, { useState } from "react";

export const CardHoverEffect = ({
  children,
  className,
  variant = "default",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "mentor";
}) => {
  const [hovered, setHovered] = useState(false);

  const teamGlow = "0 0 10px 1px rgba(113,196,255,0.09)";
  const mentorGlow = "0 0 12px 2px rgba(113,196,255,0.12)";
  const glow = variant === "mentor" ? mentorGlow : teamGlow;

  return (
    <motion.div
      className={cn(
        "relative inline-block rounded-2xl align-top overflow-hidden w-full h-full",
        className
      )}
      style={{ boxShadow: hovered ? glow : "none" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{
        scale: hovered ? (variant === "mentor" ? 1.005 : 1.003) : 1,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      {hovered && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl"
          animate={{
            boxShadow:
              variant === "mentor"
                ? [
                    "0 0 10px 1px rgba(113,196,255,0.10)",
                    "0 0 12px 2px rgba(113,196,255,0.14)",
                    "0 0 10px 1px rgba(113,196,255,0.10)",
                  ]
                : [
                    "0 0 8px 1px rgba(113,196,255,0.07)",
                    "0 0 10px 1px rgba(113,196,255,0.10)",
                    "0 0 8px 1px rgba(113,196,255,0.07)",
                  ],
          }}
          transition={{ duration: 2.4, repeat: Infinity, repeatType: "loop" }}
        />
      )}

      <div className="relative z-10 w-full h-full">{children}</div>
    </motion.div>
  );
};
