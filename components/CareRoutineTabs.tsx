"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Calendar, Moon } from "lucide-react";

type Routine = {
  key: string;
  label: string;
  icon: typeof Sun;
  cadence: string;
  tasks: { time: string; title: string; detail: string }[];
};

const routines: Routine[] = [
  {
    key: "quotidien",
    label: "Quotidien",
    icon: Sun,
    cadence: "Chaque jour, sans exception",
    tasks: [
      {
        time: "Matin",
        title: "Eau fraîche & ration",
        detail:
          "Renouvelez l'eau et servez la ration du matin. Observez l'appétit : un refus prolongé est un signal à ne pas ignorer.",
      },
      {
        time: "Midi",
        title: "Litière propre",
        detail:
          "Retirez les souillures. Un chat peut refuser une litière sale et se tourner vers des endroits inappropriés.",
      },
      {
        time: "Soir",
        title: "Jeu & interaction",
        detail:
          "Quinze minutes de jeu actif renforcent le lien et préviennent l'obésité comme l'ennui.",
      },
    ],
  },
  {
    key: "hebdomadaire",
    label: "Hebdomadaire",
    icon: Calendar,
    cadence: "Une à deux fois par semaine",
    tasks: [
      {
        time: "Lundi",
        title: "Brossage complet",
        detail:
          "Une séance approfondie pour démêler, retirer les poils morts et inspecter la peau sur l'ensemble du corps.",
      },
      {
        time: "Mercredi",
        title: "Yeux & oreilles",
        detail:
          "Nettoyez délicatement les sécrétions oculaires et vérifiez l'absence de dépôts dans les oreilles.",
      },
      {
        time: "Week-end",
        title: "Contrôle du poids",
        detail:
          "Pesez votre chat et notez la valeur. Une variation de 10% en quinze jours appelle une consultation.",
      },
    ],
  },
  {
    key: "mensuel",
    label: "Mensuel",
    icon: Moon,
    cadence: "Une fois par mois ou par trimestre",
    tasks: [
      {
        time: "Début du mois",
        title: "Griffes & coussinets",
        detail:
          "Taillez les griffes avec une pince adaptée et vérifiez l'état des coussinets : crevasses ou rougeurs doivent alerter.",
      },
      {
        time: "Mi-mois",
        title: "Vermifuge",
        detail:
          "Administrez le traitement antiparasitaire selon le protocole conseillé par votre vétérinaire.",
      },
      {
        time: "Fin du mois",
        title: "Bilan de l'environnement",
        detail:
          "Lavez les couvertures, inspectez les griffoirs et renouvelez les jouets usagés pour maintenir un espace sain.",
      },
    ],
  },
];

export function CareRoutineTabs() {
  const [active, setActive] = useState(0);
  const current = routines[active];
  const Icon = current.icon;

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {routines.map((r, i) => {
          const TabIcon = r.icon;
          const isActive = i === active;
          return (
            <button
              key={r.key}
              type="button"
              onClick={() => setActive(i)}
              className="flex items-center gap-2.5 rounded-full border px-5 py-3 text-sm transition-all duration-300"
              style={{
                background: isActive
                  ? "var(--ink)"
                  : "var(--surface)",
                color: isActive ? "var(--cream)" : "var(--ink-soft)",
                borderColor: isActive ? "var(--ink)" : "var(--border)",
              }}
            >
              <TabIcon className="h-4 w-4" strokeWidth={1.5} />
              {r.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10">
        <div className="flex items-center gap-4 border-b border-[var(--border)] pb-6">
          <span
            className="flex h-11 w-11 items-center justify-center rounded-full"
            style={{
              background: "var(--surface-sunken)",
              color: "var(--accent)",
            }}
          >
            <Icon className="h-5 w-5" strokeWidth={1.5} />
          </span>
          <div>
            <p className="font-display text-2xl text-[var(--ink)]">
              {current.label}
            </p>
            <p className="text-sm text-[var(--ink-muted)]">{current.cadence}</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={current.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid gap-px overflow-hidden rounded-[var(--radius-sm)] bg-[var(--border)] md:grid-cols-3"
          >
            {current.tasks.map((task) => (
              <li
                key={task.title}
                className="flex flex-col bg-[var(--surface-raised)] p-6"
              >
                <span className="text-xs uppercase tracking-[0.24em] text-[var(--ink-muted)]">
                  {task.time}
                </span>
                <h3 className="mt-3 font-display text-xl text-[var(--ink)]">
                  {task.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {task.detail}
                </p>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
