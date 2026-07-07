import { ClosingCTA } from "@/components/ClosingCTA";
import { CareRoutineTabs } from "@/components/CareRoutineTabs";
import { CareAccordion } from "@/components/CareAccordion";
import { Sparkles, Heart, Utensils, Star, Moon, Leaf, Check } from "lucide-react";

export const metadata = {
  title: "Soins & Hygiène — Meow Meow",
  description:
    "Conseils essentiels de soins et d'hygiène pour chats : toilettage, alimentation, santé et rituels de bien-être au quotidien.",
};

type Pillar = {
  icon: typeof Sparkles;
  label: string;
  title: string;
  description: string;
  accent: string;
};

const pillars: Pillar[] = [
  {
    icon: Sparkles,
    label: "Toilettage",
    title: "Le pelage, miroir de la santé",
    description:
      "Brossage régulier, inspection de la peau et soins adaptés au type de robe. Un rituel qui renforce le lien tout en prévenant les nœuds et les parasites.",
    accent: "var(--amber)",
  },
  {
    icon: Utensils,
    label: "Alimentation",
    title: "Une nourriture pensée pour l'espèce",
    description:
      "Rations équilibrées, hydratation constante et transitions progressives. L'alimentation est le premier pilier d'une vie féline longue et sereine.",
    accent: "var(--moss)",
  },
  {
    icon: Heart,
    label: "Santé",
    title: "Prévenir plutôt que guérir",
    description:
      "Vaccinations, vermifuges et visites annuelles. Observer les changements de comportement, c'est souvent détecter les soucis avant tout le monde.",
    accent: "var(--rose)",
  },
  {
    icon: Star,
    label: "Hygiène bucco-dentaire",
    title: "Des dents propres, une haleine saine",
    description:
      "Brossage doux, friandises dentaires et contrôles vétérinaires. La santé buccale protège le cœur et les reins sur le long terme.",
    accent: "var(--amber-soft)",
  },
  {
    icon: Moon,
    label: "Repos & bien-être",
    title: "Des espaces calmes et sécurisants",
    description:
      "Lits moelleux, zones en hauteur et coins retirés. Un chat qui dort bien est un chat dont le système immunitaire se renforce silencieusement.",
    accent: "var(--ink-soft)",
  },
  {
    icon: Leaf,
    label: "Enrichissement",
    title: "Stimuler corps et esprit",
    description:
      "Jeux d'adresse, griffoirs et promenades olfactives. L'ennui est l'ennemi silencieux du chat d'intérieur ; l'enrichissement le garde vif et équilibré.",
    accent: "var(--moss)",
  },
];

const checklist: string[] = [
  "Vérifier la propreté des yeux et des oreilles chaque semaine",
  "Inspecter le pelage après chaque sortie ou contact extérieur",
  "Renouveler l'eau de la gamelle deux fois par jour",
  "Adapter la ration au poids et à l'activité du chat",
  "Consulter le vétérinaire une fois par an minimum",
  "Brosser les dents avec une brosse adaptée, deux fois par semaine",
  "Tailler les griffes avec une pince appropriée tous les quinze jours",
  "Surveiller l'évolution du poids sur un carnet de santé",
];

export default async function SoinsPage() {
  return (
    <main className="min-h-screen">
      {/* ── Editorial hero ── */}
      <section className="relative overflow-hidden px-6 pt-32 pb-24 md:px-10 md:pt-40 md:pb-32">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, var(--amber) 0, transparent 38%), radial-gradient(circle at 80% 70%, var(--rose) 0, transparent 42%)",
          }}
        />
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)]">
            <span
              className="inline-block h-px w-10"
              style={{ background: "var(--accent)" }}
            />
            Guide des soins félin
          </div>

          <h1 className="mt-8 max-w-4xl text-balance font-display text-5xl leading-[0.98] md:text-7xl">
            Soins &amp; hygiène,
            <span className="block italic text-[var(--ink-soft)]">
              l&apos;art du quotidien
            </span>
          </h1>

          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)]">
            Un chat en bonne santé n&apos;est pas un hasard. C&apos;est la somme
            de gestes simples, répétés avec patience et tendresse. Ce guide
            rassemble les rituels essentiels pour offrir à votre compagnon une
            vie longue, sereine et pleine de douceur.
          </p>

          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--border)] md:grid-cols-4">
            {[
              { k: "12–18", v: "Années d'espérance de vie moyenne" },
              { k: "2×/sem.", v: "Brossage dentaire recommandé" },
              { k: "1×/an", v: "Bilan vétérinaire complet" },
              { k: "70%", v: "De l'eau dans le corps du chat" },
            ].map((stat) => (
              <div
                key={stat.v}
                className="bg-[var(--surface)] px-6 py-7 md:px-8 md:py-8"
              >
                <dt className="font-display text-3xl text-[var(--ink)] md:text-4xl">
                  {stat.k}
                </dt>
                <dd className="mt-2 text-sm leading-snug text-[var(--ink-muted)]">
                  {stat.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Care pillars ── */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)]">
                Les six fondations
              </p>
              <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight md:text-5xl">
                Six gestes qui changent tout
              </h2>
            </div>
            <p className="max-w-sm text-[var(--ink-soft)]">
              Chaque pilier s&apos;adresse à un besoin précis. Ensemble, ils
              tissent une routine complète, du pelage à l&apos;esprit.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <article
                  key={p.label}
                  className="group relative flex flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-8 transition-shadow duration-500 hover:shadow-[var(--shadow-card)]"
                >
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-full"
                    style={{
                      background: "var(--surface-sunken)",
                      color: p.accent,
                    }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span className="mt-7 text-xs uppercase tracking-[0.24em] text-[var(--ink-muted)]">
                    {p.label}
                  </span>
                  <h3 className="mt-3 font-display text-2xl leading-snug text-[var(--ink)]">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {p.description}
                  </p>
                  <span
                    aria-hidden
                    className="mt-6 h-px w-full origin-left scale-x-100 transition-transform duration-500 group-hover:scale-x-0"
                    style={{ background: "var(--border)" }}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Weekly routine (interactive island) ── */}
      <section
        className="px-6 py-20 md:px-10 md:py-28"
        style={{ background: "var(--surface-sunken)" }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)]">
              La routine idéale
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Un rythme pour chaque jour
            </h2>
            <p className="mt-6 text-[var(--ink-soft)]">
              Du geste du matin au soin mensuel, voici comment articuler les
              attentions au fil du temps. Sélectionnez une fréquence pour
              découvrir les gestes à adopter.
            </p>
          </div>

          <div className="mt-12">
            <CareRoutineTabs />
          </div>
        </div>
      </section>

      {/* ── Editorial grooming guide ── */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)]">
              Le toilettage en profondeur
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Brosser, observer, apaiser
            </h2>
            <p className="mt-6 text-[var(--ink-soft)]">
              Le toilettage n&apos;est pas qu&apos;esthétique. C&apos;est un
              moment de connexion où l&apos;on lit l&apos;état de la peau, la
              présence de parasites et la qualité du pelage.
            </p>
            <div
              className="mt-10 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--ink-muted)]">
                Fréquence par type de robe
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[var(--ink-soft)]">
                <li className="flex items-center justify-between border-b border-dashed border-[var(--border)] pb-3">
                  <span>Pelage court</span>
                  <span className="font-display text-base text-[var(--ink)]">
                    1×/semaine
                  </span>
                </li>
                <li className="flex items-center justify-between border-b border-dashed border-[var(--border)] pb-3">
                  <span>Pelage mi-long</span>
                  <span className="font-display text-base text-[var(--ink)]">
                    2–3×/semaine
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Pelage long</span>
                  <span className="font-display text-base text-[var(--ink)]">
                    Quotidien
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-12">
            {[
              {
                num: "01",
                t: "Préparer le matériel",
                d: "Choisissez une brosse adaptée à la longueur du poil : carte à poils pour les robes courtes, peigne à dents larges pour les pelages longs. Installez-vous dans un endroit calme, à hauteur constante, pour que le rituel devienne un repère.",
              },
              {
                num: "02",
                t: "Démêler en douceur",
                d: "Commencez par le dos et les flancs, zones les mieux tolérées. Procédez par petites sections, dans le sens du poil. Les nœuds se travaillent du bout des doigts avant d'être peignés, jamais arrachés.",
              },
              {
                num: "03",
                t: "Inspecter la peau",
                d: "Soulignez le pelage pour observer la peau. Recherchez rougeurs, pellicules, parasites ou zones de grattage. Le ventre, l'arrière des oreilles et la base de la queue méritent une attention particulière.",
              },
              {
                num: "04",
                t: "Récompenser et clôturer",
                d: "Terminez toujours par une caresse ou une friandise. Le toilettage doit rester associé à une émotion positive. La régularité prime sur la durée : dix minutes douces valent mieux qu'une séance contraignante.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="relative pl-16 md:pl-20"
              >
                <span
                  className="absolute left-0 top-0 font-display text-5xl text-[var(--taupe-deep)] md:text-6xl"
                  aria-hidden
                >
                  {step.num}
                </span>
                <h3 className="font-display text-2xl text-[var(--ink)] md:text-3xl">
                  {step.t}
                </h3>
                <p className="mt-4 leading-relaxed text-[var(--ink-soft)]">
                  {step.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Health checklist ── */}
      <section
        className="px-6 py-20 md:px-10 md:py-28"
        style={{ background: "var(--surface)" }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)]">
                Carnet de vigilance
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
                Les réflexes qui sauvent
              </h2>
              <p className="mt-6 text-[var(--ink-soft)]">
                Une check-list à garder sous la main. Cochez mentalement ces
                points chaque mois : ils couvrent l&apos;essentiel du suivi
                sanitaire et hygiénique d&apos;un chat domestique.
              </p>
              <div
                className="mt-10 inline-flex items-center gap-3 rounded-full border border-[var(--border)] px-5 py-3 text-sm text-[var(--ink-soft)]"
                style={{ background: "var(--surface-sunken)" }}
              >
                <Sparkles
                  className="h-4 w-4"
                  style={{ color: "var(--accent)" }}
                  strokeWidth={1.5}
                />
                Astuce : imprimez cette liste près de la litière.
              </div>
            </div>

            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
              {checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 bg-[var(--surface-raised)] px-6 py-5"
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    style={{
                      background: "var(--surface-sunken)",
                      color: "var(--accent)",
                    }}
                  >
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm leading-relaxed text-[var(--ink-soft)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── FAQ accordion (interactive island) ── */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)]">
              Questions fréquentes
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Vos doutes, nos réponses
            </h2>
          </div>
          <div className="mt-14">
            <CareAccordion />
          </div>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
