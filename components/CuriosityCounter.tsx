"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import type { CSSProperties } from "react";

type CuriosityCounterProps = {
  value: number;
  suffix?: string;
  className?: string;
  style?: CSSProperties;
};

export function CuriosityCounter({
  value,
  suffix = "",
  className,
  style,
}: CuriosityCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1400;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className={className} style={style}>
      {display.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}
