"use client";

import { motion } from "framer-motion";
import type { Breed } from "@/lib/catalog/breeds";
import { traitLabels } from "@/lib/catalog/breeds";

type Props = {
  temperament: Breed["temperament"];
  accent: string;
};

export function TemperamentChart({ temperament, accent }: Props) {
  return (
    <div className="flex flex-col gap-5">
      {traitLabels.map((t, i: number) => {
        const value = temperament[t.key];
        return (
          <div key={t.key} className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between">
              <span className="font-body text-[0.95rem] tracking-wide text-[var(--ink-soft)]">
                {t.label}
              </span>
              <span className="font-display text-sm tabular-nums text-[var(--ink-muted)]">
                {value}
                <span className="text-[var(--ink-muted)]/60">/5</span>
              </span>
            </div>
            <div className="relative h-2 overflow-hidden rounded-full bg-[var(--surface-sunken)]">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ backgroundColor: accent }}
                initial={{ width: 0 }}
                whileInView={{ width: `${(value / 5) * 100}%` }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 1.1,
                  delay: 0.15 + i * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
