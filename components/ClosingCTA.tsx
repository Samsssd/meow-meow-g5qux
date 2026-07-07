"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32" style={{ backgroundColor: "var(--cream-deep)" }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--amber-glow), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.2em]"
          style={{ borderColor: "var(--border)", color: "var(--ink-soft)", backgroundColor: "var(--surface)" }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--amber)" }} />
          L&apos;aventure commence ici
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl lg:text-6xl"
          style={{ color: "var(--ink)" }}
        >
          Offrez à votre chat
          <br />
          <span className="italic" style={{ color: "var(--amber)" }}>l&apos;attention qu&apos;il mérite</span>.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-pretty"
          style={{ color: "var(--ink-soft)" }}
        >
          Parcourez les races, maîtrisez les soins, décryptez les comportements
          et émerveillez-vous devant les curiosités. Le monde félin n&apos;attend que
          vous.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/races"
            className="group inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold transition-all duration-300 hover:shadow-lg"
            style={{ backgroundColor: "var(--ink)", color: "var(--surface-raised)" }}
          >
            Explorer les races
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/soins"
            className="inline-flex items-center gap-2 rounded-full border px-7 py-4 text-sm font-semibold transition-colors duration-300 hover:bg-surface"
            style={{ borderColor: "var(--border)", color: "var(--ink-soft)" }}
          >
            Conseils de soins
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
