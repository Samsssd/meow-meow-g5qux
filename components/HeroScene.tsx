"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroScene() {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: "var(--cream)" }}>
      {/* Decorative warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-[36rem] w-[36rem] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--amber-glow), transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[28rem] w-[28rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--rose), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 lg:px-10 lg:pb-32 lg:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Text column */}
          <div className="flex flex-col items-start">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.2em]"
              style={{
                borderColor: "var(--border)",
                color: "var(--ink-soft)",
                backgroundColor: "var(--surface)",
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--amber)" }} />
              L&apos;art de vivre avec un chat
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-semibold leading-[1.02] text-balance sm:text-6xl lg:text-7xl"
              style={{ color: "var(--ink)" }}
            >
              La grâce féline,
              <br />
              <span className="italic" style={{ color: "var(--amber)" }}>
                racontée avec passion
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-pretty"
              style={{ color: "var(--ink-soft)" }}
            >
              Meow Meow est une invitation à observer, comprendre et chérir nos
              compagnons à quatre pattes. Des races les plus nobles aux soins du
              quotidien, des mystères de leur comportement aux curiosités qui
              font leur légende.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/races"
                className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:shadow-lg"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--surface-raised)",
                }}
              >
                Explorer les races
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/curiosites"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-colors duration-300 hover:bg-surface"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--ink-soft)",
                }}
              >
                Curiosités félines
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-12 flex items-center gap-8"
            >
              {[
                { value: "70+", label: "Races documentées" },
                { value: "4", label: "Univers à explorer" },
                { value: "∞", label: "Tendresse féline" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="font-display text-3xl font-semibold" style={{ color: "var(--amber)" }}>
                    {stat.value}
                  </span>
                  <span className="text-xs uppercase tracking-wider" style={{ color: "var(--ink-muted)" }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Visual column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] border"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--taupe)",
                boxShadow: "var(--shadow-float)",
              }}
            >
              {/* Stylized cat portrait in CSS */}
              <div className="absolute inset-0 flex items-end justify-center">
                <motion.svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 400 500"
                  fill="none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.5 }}
                >
                  <defs>
                    <linearGradient id="furGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--surface-raised)" />
                      <stop offset="100%" stopColor="var(--taupe-deep)" />
                    </linearGradient>
                  </defs>
                  {/* Body */}
                  <ellipse cx="200" cy="380" rx="120" ry="100" fill="url(#furGrad)" />
                  {/* Head */}
                  <circle cx="200" cy="210" r="95" fill="url(#furGrad)" />
                  {/* Ears */}
                  <path d="M130 150 L115 95 L165 135 Z" fill="var(--taupe-deep)" />
                  <path d="M270 150 L285 95 L235 135 Z" fill="var(--taupe-deep)" />
                  <path d="M135 145 L128 112 L155 132 Z" fill="var(--rose)" opacity="0.4" />
                  <path d="M265 145 L272 112 L245 132 Z" fill="var(--rose)" opacity="0.4" />
                  {/* Eyes */}
                  <motion.ellipse
                    cx="170" cy="205" rx="16" ry="20" fill="var(--moss)"
                    animate={{ ry: [20, 2, 20] }}
                    transition={{ duration: 5, repeat: Infinity, repeatDelay: 3, times: [0, 0.1, 0.2] }}
                  />
                  <motion.ellipse
                    cx="230" cy="205" rx="16" ry="20" fill="var(--moss)"
                    animate={{ ry: [20, 2, 20] }}
                    transition={{ duration: 5, repeat: Infinity, repeatDelay: 3, times: [0, 0.1, 0.2] }}
                  />
                  <ellipse cx="170" cy="200" rx="4" ry="10" fill="var(--ink)" />
                  <ellipse cx="230" cy="200" rx="4" ry="10" fill="var(--ink)" />
                  <circle cx="174" cy="197" r="2.5" fill="var(--surface-raised)" />
                  <circle cx="234" cy="197" r="2.5" fill="var(--surface-raised)" />
                  {/* Nose */}
                  <path d="M195 232 L205 232 L200 240 Z" fill="var(--rose)" />
                  {/* Mouth */}
                  <path d="M200 240 Q190 252 180 246" stroke="var(--ink-soft)" strokeWidth="2" fill="none" strokeLinecap="round" />
                  <path d="M200 240 Q210 252 220 246" stroke="var(--ink-soft)" strokeWidth="2" fill="none" strokeLinecap="round" />
                  {/* Whiskers */}
                  <line x1="150" y1="235" x2="90" y2="225" stroke="var(--ink-muted)" strokeWidth="1.2" />
                  <line x1="150" y1="242" x2="88" y2="245" stroke="var(--ink-muted)" strokeWidth="1.2" />
                  <line x1="250" y1="235" x2="310" y2="225" stroke="var(--ink-muted)" strokeWidth="1.2" />
                  <line x1="250" y1="242" x2="312" y2="245" stroke="var(--ink-muted)" strokeWidth="1.2" />
                </motion.svg>
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute left-5 top-5 rounded-2xl px-4 py-3"
                style={{ backgroundColor: "color-mix(in srgb, var(--surface-raised) 90%, transparent)", backdropFilter: "blur(8px)" }}
              >
                <p className="text-xs uppercase tracking-wider" style={{ color: "var(--ink-muted)" }}>Aujourd&apos;hui</p>
                <p className="font-display text-lg font-semibold" style={{ color: "var(--ink)" }}>Le ronronnement</p>
              </motion.div>
            </div>

            {/* Floating accent dot */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 flex h-20 w-20 items-center justify-center rounded-full"
              style={{ backgroundColor: "var(--amber)", color: "var(--surface-raised)" }}
            >
              <span className="font-display text-2xl font-semibold"> Miaou</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
