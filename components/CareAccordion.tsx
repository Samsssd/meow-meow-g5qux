"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

type Faq = { q: string; a: string };

const faqs: Faq[] = [
  {
    q: "À quelle fréquence faut-il brosser un chat ?",
    a: "Cela dépend du pelage. Les robes courtes se contentent d'un brossage hebdomadaire, tandis que les chats à poils longs nécessitent un soin quotidien pour éviter les nœuds et les boules de poils. L'important est la régularité plutôt que la durée.",
  },
  {
    q: "Mon chat déteste être brossé, que faire ?",
    a: "Procédez par sessions très courtes, de quelques minutes, toujours suivies d'une récompense. Associez le brossage à un moment agréable, jamais à une contrainte. La patience et la douceur finissent toujours par payer, même avec les chats les plus réticents.",
  },
  {
    q: "Dois-je donner un bain à mon chat ?",
    a: "En règle générale, non. Les chats se nettoient eux-mêmes très efficacement. Un bain n'est justifié qu'en cas de souillure importante, de problème dermatologique ou sur conseil vétérinaire. Privilégiez toujours des produits adaptés au pH félin.",
  },
  {
    q: "Comment savoir si mon chat a des problèmes dentaires ?",
    a: "Surveillez une mauvaise haleine persistante, une difficulté à manger, un bavage excessif ou un grincement des dents. Un examen annuel chez le vétérinaire permet de détecter précocement le tartre et les lésions gingivales.",
  },
  {
    q: "Quels signes doivent déclencher une visite vétérinaire ?",
    a: "Une perte d'appétit de plus de vingt-quatre heures, une baisse d'activité marquée, des vomissements répétés, des changements dans la litière ou une perte de poids soudaine sont autant de signaux qui justifient une consultation rapide.",
  },
];

export function CareAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        return (
          <li key={faq.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
              aria-expanded={isOpen}
            >
              <span
                className="font-display text-xl text-[var(--ink)] transition-colors duration-300 md:text-2xl"
                style={{
                  color: isOpen ? "var(--accent)" : "var(--ink)",
                }}
              >
                {faq.q}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                style={{
                  background: isOpen ? "var(--accent)" : "var(--surface-sunken)",
                  color: isOpen ? "var(--cream)" : "var(--ink-soft)",
                }}
              >
                <Plus className="h-4 w-4" strokeWidth={2} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-[var(--ink-soft)]">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
