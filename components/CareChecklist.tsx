"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

type Props = {
  items: string[];
};

export function CareChecklist({ items }: Props) {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
  const done = checked.filter(Boolean).length;

  const toggle = (i: number) => {
    setChecked((prev) => prev.map((v: boolean, idx: number) => (idx === i ? !v : v)));
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span className="font-body text-sm text-[var(--ink-muted)]">
          Cochez pour suivre votre routine
        </span>
        <span className="font-display text-sm tabular-nums text-[var(--ink)]">
          {done}/{items.length}
        </span>
      </div>

      <ul className="flex flex-col gap-3">
        {items.map((item: string, i: number) => {
          const isChecked = checked[i];
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => toggle(i)}
                className="group flex w-full items-center gap-4 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-raised)] px-5 py-4 text-left transition-colors duration-300 hover:border-[var(--accent)]"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isChecked
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--surface-raised)]"
                      : "border-[var(--border)] bg-transparent text-transparent group-hover:border-[var(--accent-soft)]"
                  }`}
                >
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <span
                  className={`font-body text-[0.98rem] leading-snug transition-colors duration-300 ${
                    isChecked
                      ? "text-[var(--ink-muted)] line-through decoration-[var(--accent-soft)]/60"
                      : "text-[var(--ink-soft)]"
                  }`}
                >
                  {item}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {done === items.length && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 rounded-[var(--radius-md)] bg-[var(--accent-glow)]/40 px-5 py-4"
          >
            <Sparkles className="h-5 w-5 text-[var(--accent)]" />
            <span className="font-body text-sm text-[var(--ink)]">
              Routine complète : votre chat est entre de bonnes pattes.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
