"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FACTS = [
  {
    number: "01",
    title: "Le ronronnement, une fréquence de guérison",
    text: "Les chats ronronnent entre 25 et 150 Hz, une fréquence qui favoriserait la réparation des tissus et le soulagement de la douleur.",
  },
  {
    number: "02",
    title: "Des moustaches qui mesurent le monde",
    text: "Les vibrisses d'un chat sont aussi sensibles que nos doigts : elles lui permettent de juger un espace au millimètre près, même dans l'obscurité.",
  },
  {
    number: "03",
    title: "Un sommeil de champion",
    text: "Un chat dort en moyenne 13 à 16 heures par jour. Les chatons et les chats âgés peuvent atteindre 20 heures, essentiels à leur développement.",
  },
];

export function DidYouKnow() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32" style={{ backgroundColor: "var(--ink)" }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--amber), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 max-w-2xl"
        >
          <span className="text-xs uppercase tracking-[0.22em]" style={{ color: "var(--amber-glow)" }}>
            Le saviez-vous ?
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl" style={{ color: "var(--surface-raised)" }}>
            Trois vérités qui rendent
            <br />
            <span className="italic" style={{ color: "var(--amber-soft)" }}>le chat fascinant</span>
          </h2>
        </motion.div>

        <div className="grid gap-px overflow-hidden rounded-[var(--radius-lg)]" style={{ backgroundColor: "color-mix(in srgb, var(--ink) 85%, transparent)" }}>
          {FACTS.map((fact, i) => (
            <motion.div
              key={fact.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col gap-5 p-8 transition-colors duration-500 hover:bg-[color-mix(in_srgb,var(--ink)_70%,transparent)] sm:flex-row sm:items-start sm:gap-8 lg:p-10"
              style={{ backgroundColor: "var(--ink)" }}
            >
              <span
                className="font-display text-5xl font-semibold leading-none"
                style={{ color: "var(--amber)" }}
              >
                {fact.number}
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="font-display text-2xl font-semibold" style={{ color: "var(--surface-raised)" }}>
                  {fact.title}
                </h3>
                <p className="max-w-xl text-[15px] leading-relaxed" style={{ color: "color-mix(in srgb, var(--surface-raised) 72%, transparent)" }}>
                  {fact.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex justify-center"
        >
          <Link
            href="/curiosites"
            className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:shadow-lg"
            style={{
              backgroundColor: "var(--amber)",
              color: "var(--ink)",
            }}
          >
            Plus de curiosités félines
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
