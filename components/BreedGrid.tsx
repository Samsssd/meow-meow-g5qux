"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, Sparkles, ArrowUpRight } from "lucide-react";
import type { Breed } from "@/lib/catalog/breeds";

const ACCENT: Record<Breed["accent"], string> = {
  amber: "var(--amber)",
  rose: "var(--rose)",
  moss: "var(--moss)",
};

const FILTERS: Array<"Toutes" | "Calme" | "Actif" | "Affectionné" | "Indépendant" | "Joueur"> = [
  "Toutes",
  "Calme",
  "Actif",
  "Affectionné",
  "Indépendant",
  "Joueur",
];

export function BreedGrid({ breeds }: { breeds: Breed[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Toutes");

  const categoryOf = (b: Breed): string => {
    const t = b.temperament;
    if (t.sociabilite <= 2) return "Indépendant";
    if (t.affection >= 4) return "Affectionné";
    if (t.energie >= 4) return "Actif";
    if (t.energie <= 2) return "Calme";
    return "Joueur";
  };

  const visible =
    filter === "Toutes"
      ? breeds
      : breeds.filter((b: Breed) => categoryOf(b) === filter);

  return (
    <div>
      {/* ── Filter bar ── */}
      <div className="mb-12 flex flex-wrap items-center gap-2.5">
        <span className="mr-2 text-xs uppercase tracking-[0.25em] text-[var(--ink-muted)]">
          Caractère
        </span>
        {FILTERS.map((f: (typeof FILTERS)[number]) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-[var(--radius-full)] border px-4 py-2 text-sm transition-all duration-300 ${
                active
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface-raised)]"
                  : "border-[var(--border)] bg-transparent text-[var(--ink-soft)] hover:border-[var(--ink-soft)] hover:text-[var(--ink)]"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* ── Grid ── */}
      <motion.div
        layout
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((b: Breed, i: number) => (
          <motion.article
            key={b.slug}
            layout
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.6,
              delay: (i % 3) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-raised)] p-7 transition-shadow duration-500 hover:shadow-[var(--shadow-card)]"
          >
            {/* accent bar */}
            <span
              className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
              style={{ background: ACCENT[b.accent] }}
            />

            {/* header */}
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="mb-1 text-[0.65rem] uppercase tracking-[0.3em] text-[var(--ink-muted)]">
                  {String(i + 1).padStart(2, "0")} — {categoryOf(b)}
                </p>
                <h3 className="font-display text-2xl leading-tight text-[var(--ink)]">
                  {b.name}
                </h3>
              </div>
              <span
                className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: ACCENT[b.accent] }}
                aria-hidden
              />
            </div>

            {/* origin + description */}
            <p className="mb-4 flex items-center gap-2 text-sm text-[var(--ink-soft)]">
              <Globe className="h-4 w-4" style={{ color: ACCENT[b.accent] }} />
              {b.origin}
            </p>
            <p className="mb-6 text-sm leading-relaxed text-[var(--ink-soft)]">
              {b.description}
            </p>

            {/* temperament tags */}
            <div className="mb-6 flex flex-wrap gap-2">
              {Object.keys(b.temperament).map((t: string) => (
                <span
                  key={t}
                  className="rounded-[var(--radius-full)] bg-[var(--surface-sunken)] px-3 py-1 text-xs text-[var(--ink-soft)]"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* meta footer */}
            <div className="mt-auto border-t border-[var(--border)] pt-5">
              <div className="mb-4 flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span>{b.characteristics.esperanceVie}</span>
                <span>{b.characteristics.poids}</span>
              </div>
              <div className="mb-5 flex items-center gap-2">
                <Sparkles
                  className="h-3.5 w-3.5"
                  style={{ color: ACCENT[b.accent] }}
                />
                <div className="flex gap-1.5">
                  {Array.from({ length: 5 }).map((_: unknown, d: number) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 rounded-full transition-colors"
                      style={{
                        background:
                          d < b.temperament.energie
                            ? ACCENT[b.accent]
                            : "var(--taupe-deep)",
                      }}
                    />
                  ))}
                </div>
                <span className="ml-1 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                  Énergie
                </span>
              </div>

              <Link
                href={`/races/${b.slug}`}
                className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)]"
              >
                Découvrir la race
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </Link>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {visible.length === 0 && (
        <p className="py-20 text-center text-[var(--ink-muted)]">
          Aucune race dans cette famille pour le moment.
        </p>
      )}
    </div>
  );
}
