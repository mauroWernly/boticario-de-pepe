"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { Particles } from "@/components/ui/particles";

/**
 * Polvo dorado detrás del contenido del hero.
 * - Nunca monta el canvas con `prefers-reduced-motion` (useReducedMotion +
 *   Motion reacciona al cambio de preferencia en vivo).
 * - 48 partículas en desktop, 28 en mobile.
 * - `aria-hidden`, `pointer-events-none`, z-index por debajo del contenido.
 */
export function HeroDust({ color = "#D2B47A" }: { color?: string }) {
  const reduce = useReducedMotion();
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (reduce) return null;

  return (
    <div className="hero-dust motion-reduce:hidden" aria-hidden="true">
      <Particles
        className="absolute inset-0"
        quantity={compact ? 28 : 48}
        staticity={60}
        ease={60}
        size={0.35}
        color={color}
        vx={0}
        vy={-0.03}
        refresh={false}
      />
    </div>
  );
}
