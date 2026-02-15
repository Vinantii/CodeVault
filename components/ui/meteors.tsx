"use client"

import React, { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

interface MeteorsProps {
  number?: number
  minDelay?: number
  maxDelay?: number
  minDuration?: number
  maxDuration?: number
  angle?: number
  className?: string
}

export const Meteors = ({
  number = 20,
  minDelay = 0.2,
  maxDelay = 1.2,
  minDuration = 2,
  maxDuration = 10,
  angle = 215,
  className,
}: MeteorsProps) => {
  const [meteorStyles, setMeteorStyles] = useState<Array<React.CSSProperties>>(
    []
  )

  useEffect(() => {
    const styles = [...new Array(number)].map(() => ({
      "--angle": -angle + "deg",
      top: `${Math.floor(Math.random() * 60) - 10}%`,
      left: `${Math.floor(Math.random() * 140) - 20}%`,
      animationDelay: Math.random() * (maxDelay - minDelay) + minDelay + "s",
      animationDuration:
        (Math.random() * (maxDuration - minDuration) + minDuration).toFixed(2) + "s",
      opacity: (Math.random() * 0.5 + 0.3).toFixed(2), // Random opacity for lighter look
    }))
    setMeteorStyles(styles)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [number, minDelay, maxDelay, minDuration, maxDuration, angle])

  return (
    <>
      {meteorStyles.map((style, idx) => (
        <span
          key={idx}
          className="absolute pointer-events-none"
          style={{
            ...style,
            transform: `rotate(${(style as any)["--angle"] || "-215deg"})`,
          }}
        >
          <span
            className={cn(
              "animate-meteor absolute top-0 left-0 size-[1.5px] rounded-full bg-[#EDCBA8] shadow-[0_0_0_1px_rgba(237,203,168,0.1)]",
              className
            )}
          >
            {/* Meteor Tail */}
            <div className="pointer-events-none absolute top-1/2 right-[0%] h-px w-[80px] -translate-y-1/2 bg-gradient-to-l from-[#EDCBA8]/40 to-transparent" />
          </span>
        </span>
      ))}
    </>
  );
};
