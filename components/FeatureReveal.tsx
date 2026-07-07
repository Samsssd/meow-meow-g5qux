"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Heart, Leaf, Sparkles, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Feature = {
  href: string;
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
  accent: string;
};

const FEATURES: Feature[] = [
  {
    href: "/races",
    icon: Star,
    label: "Races",
    title: "Une galerie de races",
    description:
      "Du Maine Coon majestueux au Siamois bavard, explorez les traits, les origines et les tempéraments qui distinguent chaque race de chat.",
    accent: "var(--amber)",
  },
  {
    href: "/soins",
    icon: Heart,
    label: "Soins",
    title: "Le bien-être au quotidien",
    description:
      "Toilettage, alimentation, santé et hygiène : des conseils attentifs pour offrir à votre chat une vie longue, saine et heureuse.",
    accent: "var(--rose)",
  },
  {
    href: "/comportement",
    icon: Leaf,
    label: "Comportement",
    title: "Décrypter le langage félin",
    description:
      "Ronronnements, queues qui frémissent, pupilles dilatées : apprenez à lire les émotions et les intentions derrière chaque geste.",
    accent: "var(--moss)",
  },
  {
    href: "/curiosites",
    icon: Sparkles,
    label: "Curiosités",
    title: "Les mystères du chat",
    description:
      "Pourquoi ronronne-t-il ? Voit-il vraiment dans le noir ? Plongez dans les faits insolites et les légendes qui entourent les félins.",
    accent: "var(--amber-soft)",
  },
];

export function FeatureReveal() {
  return (
    <section className="relative py-24 lg:py-32" style={{ backgroundColor: "var(--surface)" }}>
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.22em]" style={{ color: "var(--amber)" }}>
              Quatre univers, un seul amour
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl" style={{ color: "var(--ink)" }}>
              Tout ce qu&apos;il faut savoir
              <br />
              <span className="italic" style={{ color: "var(--ink-soft)" }}>pour comprendre votre chat</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Meow Meow rassemble en quatre sections l&apos;essentiel du savoir félin,
            écrit avec rigueur et tendresse par des amoureux des chats.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={feature.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border p-8 transition-all duration-500 hover:shadow-lg"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface-raised)",
                  }}
                >
                  <div
                    className="absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
                    style={{ backgroundColor: feature.accent }}
                  />
                  <div className="mb-6 flex items-center justify-between">
                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-[var(--radius-md)]"
                      style={{ backgroundColor: "color-mix(in srgb, var(--cream-deep) 70%, transparent)", color: feature.accent }}
                    >
                      <Icon size={24} strokeWidth={1.5} />
                    </span>
                    <span className="text-xs uppercase tracking-[0.18em]" style={{ color: "var(--ink-muted)" }}>
                      {feature.label}
                    </span>
                  </div>
                  <h3 className="mb-3 font-display text-2xl font-semibold" style={{ color: "var(--ink)" }}>
                    {feature.title}
                  </h3>
                  <p className="mb-6 flex-1 text-[15px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                    {feature.description}
                  </p>
                  <span
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-300 group-hover:gap-3"
                    style={{ color: feature.accent }}
                  >
                    Découvrir
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
