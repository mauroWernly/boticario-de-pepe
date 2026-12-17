"use client"

import React from "react"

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

/**
 * Lluvia de meteoros decorativa.
 *
 * Nota del proyecto: la versión original de Magic UI generaba las posiciones
 * con `Math.random()` dentro de un `useEffect` + `setState`, lo que dispara
 * `react-hooks/set-state-in-effect` y un render extra. Acá las posiciones se
 * derivan de forma determinista del índice (estable entre servidor y cliente).
 */
export const Meteors = ({
  number = 20,
  minDelay = 0.2,
  maxDelay = 1.2,
  minDuration = 2,
  maxDuration = 10,
  angle = 215,
  className,
}: MeteorsProps) => {
  const meteors = Array.from({ length: number }, (_, i) => {
    const spread = ((i * 37) % 100) / 100
    const delay =
      minDelay + (((i * 61) % 100) / 100) * (maxDelay - minDelay)
    const duration =
      minDuration + (((i * 53) % 100) / 100) * (maxDuration - minDuration)

    return {
      "--angle": `${-angle}deg`,
      top: "-5%",
      left: `${Math.round(spread * 100)}%`,
      animationDelay: `${delay.toFixed(2)}s`,
      animationDuration: `${duration.toFixed(2)}s`,
    } as React.CSSProperties
  })

  return (
    <>
      {meteors.map((style, idx) => (
        // Meteor Head
        <span
          key={idx}
          style={style}
          className={cn(
            "animate-meteor pointer-events-none absolute size-0.5 rotate-(--angle) rounded-full bg-zinc-500 shadow-[0_0_0_1px_#ffffff10] motion-reduce:hidden",
            className
          )}
        >
          {/* Meteor Tail */}
          <div className="pointer-events-none absolute top-1/2 -z-10 h-px w-12.5 -translate-y-1/2 bg-linear-to-r from-zinc-500 to-transparent" />
        </span>
      ))}
    </>
  )
}
