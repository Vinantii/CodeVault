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
      top: "-5%",
      left: `calc(0% + ${Math.floor(Math.random() * window.innerWidth)}px)`,
      animationDelay: Math.random() * (maxDelay - minDelay) + minDelay + "s",
      animationDuration:
        Math.floor(Math.random() * (maxDuration - minDuration) + minDuration) +
        "s",
    }))
    setMeteorStyles(styles)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [number, minDelay, maxDelay, minDuration, maxDuration, angle])

  return (
    <>
      {meteorStyles.map((style, idx) => (
        <span
          key={idx}
          className="absolute top-0 left-0 pointer-events-none"
          style={{
            ...style,
            transform: `rotate(${(style as any)["--angle"] || "-215deg"})`,
          }}
        >
          <span
            className={cn(
              "animate-meteor absolute top-0 left-0 size-1 rounded-full bg-[#EDCBA8] shadow-[0_0_0_2px_rgba(237,203,168,0.2)]",
              className
            )}
          >
            {/* Meteor Tail */}
            <div className="pointer-events-none absolute top-1/2 right-[1px] h-px w-[100px] -translate-y-1/2 bg-gradient-to-l from-[#EDCBA8] to-transparent" />
          </span>
        </span>
      ))}
    </>
  );
};
