import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Heart, Leaf, Eye, Moon, Wind, Gift, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Comportement félin — Meow Meow",
  description:
    "Décryptez le comportement de votre chat : langage corporel, vocalises, marquage, rythme de vie et relations sociales. Un guide élégant pour mieux comprendre l'âme féline.",
};

type BehaviorSection = {
  id: string;
  icon: "eye" | "wind" | "moon" | "heart" | "leaf" | "gift";
  title: string;
  subtitle: string;
  body: string[];
};

const sections: BehaviorSection[] = [
  {
    id: "langage-corporel",
    icon: "eye",
    title: "Le langage du corps",
    subtitle: "Une chorégraphie silencieuse",
    body: [
      "Un chat ne parle pas, il signe. Chaque mouvement de queue, chaque angle d'oreille, chaque plissement de paupière est une phrase complète adressée à celui qui sait regarder.",
      "La queue dressée verticalement est une invitation joyeuse ; elle frémit à son extrémité lorsque l'émotion grandit. Une queue qui bat latéralement, en revanche, signale une irritation montante qu'il vaut mieux respecter.",
      "Les oreilles tournées vers l'avant expriment la curiosité ; couchées sur les côtés, elles annoncent la peur ou la colère. Et ce lent clignement des yeux à demi-clos ? C'est le plus tendre des cadeaux félines : un baiser silencieux qui signifie la confiance absolue.",
    ],
  },
  {
    id: "vocalises",
    icon: "wind",
    title: "Le répertoire vocal",
    subtitle: "Miaulements, ronronnements et frémissements",
    body: [
      "Le miaulement est une invention du chat pour l'humain : entre adultes, les chats s'en passent presque entièrement, préférant les postures et les regards. Mais avec nous, ils orchestrent toute une gamme — réclamations, salutations, plaintes, murmures.",
      "Le ronronnement, lui, demeure un mystère enchanteur. Il accompagne le contentement, certes, mais aussi la douleur et la convalescence : les fréquences basses qu'il émet favoriseraient la réparation des tissus et le calme nerveux.",
      "Les chirrutations — ces petits roucoulades aiguës — traduisent une excitation joyeuse, souvent à l'approche d'un repas ou d'un être aimé. Leurs frémissements sont une partition d'affection.",
    ],
  },
  {
    id: "rythme",
    icon: "moon",
    title: "Le rythme crépusculaire",
    subtitle: "Vivre entre deux lumières",
    body: [
      "Le chat est crépusculaire : son activité culmine à l'aube et au crépuscule, ces heures tendres où le monde bascule. C'est alors que la chasse s'organise, que les territoires se parcourent, que les sens s'affinent.",
      "Le reste du temps, il dort — jusqu'à seize heures par jour. Ce sommeil est léger, fractionné, toujours prêt à se rompre : un héritage de ses ancêtres sauvages qui ne pouvaient se permettre une véritable torpeur.",
      "Respecter ces rythmes, c'est offrir à son chat des moments d'activité partagée au lever du jour et au tomber de la nuit, plutôt qu'une agitation nocturne qui contrarie sa nature profonde.",
    ],
  },
  {
    id: "territoire",
    icon: "leaf",
    title: "Le territoire et le marquage",
    subtitle: "Géographie intime d'un chasseur",
    body: [
      "Le territoire du chat se compose de cercles concentriques : le cœur, lieu de repos et de nourriture ; le domaine de chasse ; et les confins, zones de patrouille et de rencontres.",
      "Le marquage se fait par les joues, les pattes, les griffes — et parfois par l'urine. Le frottement de la tête contre nos chevilles n'est pas seulement une caresse : c'est un dépôt de phéromones qui nous inscrit dans sa carte du monde.",
      "Griffer un meuble, c'est à la fois entretenir ses griffes, étirer ses muscles et laisser une signature visuelle et olfactive. Offrir un griffoir adapté, c'est traduire ce besoin plutôt que le punir.",
    ],
  },
  {
    id: "social",
    icon: "heart",
    title: "La vie sociale",
    subtitle: "Solitaire et attaché tout à la fois",
    body: [
      "Le chat est souvent qualifié de solitaire, mais la réalité est plus nuancée. Dans la nature, les femelles apparentées forment des colonies coopératives ; les mâles circulent entre ces réseaux avec une prudence calculée.",
      "Avec l'humain, le chat tisse un lien d'attachement réel, mesurable : les études montrent qu'il se tourne vers son maître en situation de stress, tout comme un enfant vers son parent. La différence tient à l'expression : le chat ne pleure pas, il revient se blottir.",
      "La cohabitation entre chats demande du temps et de la géographie : plusieurs ressources (litières, gamelles, perchoirs) réparties dans l'espace évitent la compétition et préservent l'harmonie.",
    ],
  },
  {
    id: "jeu",
    icon: "gift",
    title: "Le jeu et la chasse",
    subtitle: "L'instinct en représentation",
    body: [
      "Le jeu du chat reproduit la séquence de chasse : repérer, traquer, bondir, capturer, mordre. Une canne à pêche, une balle lancée, un plumeau agité — chacun réveille un fragment d'un héritage millénaire.",
      "Terminer la séquence par une récompense alimentaire apporte une conclusion satisfaisante à la partie : le proies simulées deviennent une vraie capture, et le cycle s'achève dans l'apaisement.",
      "Un chat privé de jeu développe de l'ennui, parfois de l'anxiété ; un chat qui joue chaque jour reste souple, vif et serein. Le jeu n'est pas un luxe : c'est un soin à part entière.",
    ],
  },
];

const iconMap = {
  eye: Eye,
  wind: Wind,
  moon: Moon,
  heart: Heart,
  leaf: Leaf,
  gift: Gift,
};

const quickFacts: { label: string; value: string }[] = [
  { label: "Heures de sommeil", value: "12 à 16" },
  { label: "Sons distincts", value: "Plus de 100" },
  { label: "Champs visuels", value: "200°" },
  { label: "Vibrisses par joue", value: "12 environ" },
];

export default async function ComportementPage() {
  return (
    <main className="min-h-screen">
      {/* ── Intro éditoriale ── */}
      <section className="relative overflow-hidden px-6 pt-32 pb-24 md:px-12 md:pt-40 md:pb-32">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, var(--amber) 0, transparent 40%), radial-gradient(circle at 80% 70%, var(--moss) 0, transparent 45%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl">
          <div className="mb-8 flex items-center gap-3">
            <Sparkles className="h-5 w-5" style={{ color: "var(--amber)" }} />
            <span
              className="font-body text-xs uppercase tracking-[0.3em]"
              style={{ color: "var(--ink-muted)" }}
            >
              Comportement
            </span>
          </div>
          <h1
            className="font-display text-balance text-5xl md:text-7xl"
            style={{ color: "var(--ink)" }}
          >
            L&apos;âme féline,
            <br />
            <span style={{ color: "var(--amber)" }}>décryptée avec tendresse</span>
          </h1>
          <p
            className="mt-8 max-w-2xl font-body text-lg leading-relaxed md:text-xl"
            style={{ color: "var(--ink-soft)" }}
          >
            Un chat n&apos;est pas un petit chien, ni un mystère inaccessible. C&apos;est un être
            subtil dont chaque geste porte un sens. Apprendre à lire sa posture, écouter ses
            silences et respecter ses rythmes, c&apos;est entrer dans une conversation sans mots
            qui dure toute une vie.
          </p>

          <div className="mt-12 flex flex-wrap gap-3">
            {sections.map((s: BehaviorSection) => (
              <Link
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border px-4 py-2 font-body text-sm transition-colors hover:bg-[var(--surface-sunken)]"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--ink-soft)",
                }}
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bandeau de chiffres ── */}
      <section className="px-6 md:px-12">
        <div
          className="mx-auto grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-lg)] md:grid-cols-4"
          style={{
            background: "var(--border)",
            boxShadow: "var(--shadow-soft)",
          }}
        >
          {quickFacts.map((f: { label: string; value: string }, i: number) => (
            <div
              key={i}
              className="px-6 py-8 text-center"
              style={{ background: "var(--surface-raised)" }}
            >
              <div
                className="font-display text-4xl md:text-5xl"
                style={{ color: "var(--amber)" }}
              >
                {f.value}
              </div>
              <div
                className="mt-2 font-body text-xs uppercase tracking-[0.18em]"
                style={{ color: "var(--ink-muted)" }}
              >
                {f.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Sections thématiques ── */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-5xl space-y-20 md:space-y-28">
          {sections.map((s: BehaviorSection, i: number) => {
            const Icon = iconMap[s.icon];
            const reversed = i % 2 === 1;
            return (
              <article
                key={s.id}
                id={s.id}
                className="scroll-mt-24 grid items-start gap-8 md:grid-cols-12 md:gap-12"
              >
                {/* Colonne icône / numéro */}
                <div
                  className={`md:col-span-4 ${reversed ? "md:order-2" : ""}`}
                >
                  <div
                    className="flex items-center gap-5 rounded-[var(--radius-md)] p-6"
                    style={{
                      background: "var(--surface-raised)",
                      boxShadow: "var(--shadow-soft)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
                      style={{ background: "var(--cream-deep)" }}
                    >
                      <Icon
                        className="h-6 w-6"
                        style={{ color: "var(--amber)" }}
                      />
                    </div>
                    <div>
                      <div
                        className="font-body text-xs uppercase tracking-[0.25em]"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {String(i + 1).padStart(2, "0")} — {s.subtitle}
                      </div>
                      <h2
                        className="mt-1 font-display text-2xl md:text-3xl"
                        style={{ color: "var(--ink)" }}
                      >
                        {s.title}
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Colonne texte */}
                <div
                  className={`md:col-span-8 ${reversed ? "md:order-1" : ""}`}
                >
                  <div className="space-y-5">
                    {s.body.map((p: string, j: number) => (
                      <p
                        key={j}
                        className="font-body text-base leading-[1.8] md:text-lg"
                        style={{ color: "var(--ink-soft)" }}
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── Citation finale ── */}
      <section className="px-6 pb-24 md:px-12 md:pb-32">
        <div
          className="relative mx-auto max-w-3xl overflow-hidden rounded-[var(--radius-xl)] px-8 py-16 text-center md:px-16 md:py-24"
          style={{
            background: "var(--surface-raised)",
            boxShadow: "var(--shadow-card)",
            border: "1px solid var(--border)",
          }}
        >
          <Star
            className="mx-auto h-8 w-8"
            style={{ color: "var(--amber-soft)" }}
          />
          <blockquote
            className="mt-8 font-display text-3xl leading-snug md:text-4xl"
            style={{ color: "var(--ink)" }}
          >
            « Le chat ne se laisse pas comprendre : il se laisse deviner. »
          </blockquote>
          <p
            className="mt-6 font-body text-sm uppercase tracking-[0.25em]"
            style={{ color: "var(--ink-muted)" }}
          >
            Une vérité d&apos;éleveur
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/soins"
              className="rounded-full px-7 py-3 font-body text-sm font-medium transition-transform hover:scale-[1.02]"
              style={{
                background: "var(--amber)",
                color: "var(--surface-raised)",
                boxShadow: "var(--shadow-soft)",
              }}
            >
              Conseils de soins
            </Link>
            <Link
              href="/races"
              className="rounded-full border px-7 py-3 font-body text-sm font-medium transition-colors hover:bg-[var(--surface-sunken)]"
              style={{
                borderColor: "var(--border)",
                color: "var(--ink-soft)",
              }}
            >
              Explorer les races
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
