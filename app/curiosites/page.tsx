import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { CuriosityCounter } from "@/components/CuriosityCounter";
import { ClosingCTA } from "@/components/ClosingCTA";

export const metadata: Metadata = {
  title: "Curiosités félines — Meow Meow",
  description:
    "Faits insolites, records et merveilles du monde félin : anatomie secrète, comportements mystérieux et histoires oubliées des chats.",
};

type Fact = {
  n: string;
  category: "Anatomie" | "Comportement" | "Histoire" | "Records";
  title: string;
  body: string;
  figure: string;
  unit: string;
};

const facts: Fact[] = [
  {
    n: "01",
    category: "Anatomie",
    title: "Trente-deux muscles par oreille",
    body:
      "Chaque oreille de chat est pilotée par trente-deux muscles indépendants, lui permettant de pivoter à cent quatre-vingts degrés et de cibler un son à la fraction de seconde près — fut-il le froissement d'une feuille à dix mètres.",
    figure: "180",
    unit: "degrés de rotation",
  },
  {
    n: "02",
    category: "Comportement",
    title: "Le ronronnement qui répare",
    body:
      "Le ronronnement vibre entre vingt-cinq et cent cinquante hertz, une fréquence que la médecine associe à la réduction des inflammations et à la consolidation osseuse. Le chat se soigne en ronronnant.",
    figure: "150",
    unit: "hertz apaisants",
  },
  {
    n: "03",
    category: "Records",
    title: "Creme Puff, trente-huit ans",
    body:
      "Creme Puff, une chatte d'Austin, a vécu trente-huit ans et trois jours — le record mondial de longévité féline officiellement enregistré. Elle mangeait, dit-on, un peu de brocoli et un filet de café au lait.",
    figure: "38",
    unit: "années de vie",
  },
  {
    n: "04",
    category: "Anatomie",
    title: "Un nez comme une empreinte",
    body:
      "Le dessin ridé du nez d'un chat est unique à chaque individu, à la manière d'une empreinte digitale humaine. Aucun minou au monde ne partage votre compagnon de canapé.",
    figure: "1",
    unit: "signature olfactive",
  },
  {
    n: "05",
    category: "Comportement",
    title: "Le sommeil, art total",
    body:
      "Un chat consacre près de soixante-dix pour cent de son existence à dormir, et trente pour cent supplémentaires à se toiletter. Il ne lui reste qu'une fenêtre étroite pour chasser, jouer et vous ignorer avec grâce.",
    figure: "70",
    unit: "pour cent de sommeil",
  },
  {
    n: "06",
    category: "Histoire",
    title: "La chatière de Newton",
    body:
      "La légende veut qu'Isaac Newton, las de voir son chat gratter la porte de son cabinet, ait fait percer un trou garni d'un volet — l'ancêtre de la chatière moderne. La science, parfois, commence par un service rendu à un chat.",
    figure: "1",
    unit: "invention domestique",
  },
];

const featured = {
  kicker: "Le saviez-vous",
  title: "Les vibrisses, un sixième sens",
  body:
    "Les moustaches du chat ne sont pas de simples poils : ce sont des organes sensoriels capables de détecter les variations infimes de courant d'air. Elles lui permettent de mesurer l'étroiture d'un passage sans le voir et de sentir le déplacement d'une proie dans l'obscurité totale.",
  caption: "Vibrisses — du latin vibrare, « trembler ».",
};

export default async function CuriositesPage() {
  return (
    <main className="relative">
      {/* ── Editorial header ── */}
      <section className="relative overflow-hidden px-6 pt-32 pb-20 md:px-10 md:pt-40 md:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(var(--ink) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <div className="flex items-center gap-3">
              <span
                className="inline-block h-px w-12"
                style={{ background: "var(--accent)" }}
              />
              <span
                className="font-body text-xs uppercase tracking-[0.32em]"
                style={{ color: "var(--ink-muted)" }}
              >
                Dossier — Curiosités
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1
              className="mt-8 font-display text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.92] text-balance"
              style={{ color: "var(--ink)" }}
            >
              Le chat, ce mystère
              <br />
              <span style={{ color: "var(--accent)" }}>qui s&apos;observe.</span>
            </h1>
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
            <Reveal delay={0.16}>
              <p
                className="font-body text-lg leading-relaxed md:text-xl"
                style={{ color: "var(--ink-soft)" }}
              >
                Sous la patte veloutée et le regard ambré se cache une machine
                biologique d&apos;une précision confondante. Ici, pas de
                légendes tièdes : seulement des faits étranges, des records
                vertigineux et des détails d&apos;anatomie qui rappellent à quel
                point le chat ordinaire est, en réalité, un prodige.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <dl
                className="grid grid-cols-3 gap-4 self-end rounded-[var(--radius-md)] p-6"
                style={{
                  background: "var(--surface-raised)",
                  boxShadow: "var(--shadow-soft)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="col-span-1">
                  <CuriosityCounter
                    value={6}
                    suffix=""
                    className="font-display text-4xl md:text-5xl"
                    style={{ color: "var(--accent)" }}
                  />
                  <dt
                    className="mt-1 font-body text-[0.7rem] uppercase tracking-[0.18em]"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Faits
                  </dt>
                </div>
                <div className="col-span-1">
                  <CuriosityCounter
                    value={4}
                    suffix=""
                    className="font-display text-4xl md:text-5xl"
                    style={{ color: "var(--ink)" }}
                  />
                  <dt
                    className="mt-1 font-body text-[0.7rem] uppercase tracking-[0.18em]"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Thèmes
                  </dt>
                </div>
                <div className="col-span-1">
                  <CuriosityCounter
                    value={9000}
                    suffix="+"
                    className="font-display text-4xl md:text-5xl"
                    style={{ color: "var(--ink)" }}
                  />
                  <dt
                    className="mt-1 font-body text-[0.7rem] uppercase tracking-[0.18em]"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Ans d&apos;histoire
                  </dt>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Featured long-form block ── */}
      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <article
              className="relative overflow-hidden rounded-[var(--radius-lg)] p-8 md:p-16"
              style={{
                background: "var(--surface-sunken)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-30"
                style={{
                  background:
                    "radial-gradient(circle, var(--amber-glow), transparent 70%)",
                }}
              />
              <div className="relative grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-20">
                <div>
                  <span
                    className="font-body text-xs uppercase tracking-[0.3em]"
                    style={{ color: "var(--accent)" }}
                  >
                    {featured.kicker}
                  </span>
                  <h2
                    className="mt-5 font-display text-4xl leading-tight md:text-5xl"
                    style={{ color: "var(--ink)" }}
                  >
                    {featured.title}
                  </h2>
                  <p
                    className="mt-6 font-body text-sm italic"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {featured.caption}
                  </p>
                </div>
                <p
                  className="font-body text-lg leading-relaxed md:text-xl"
                  style={{ color: "var(--ink-soft)" }}
                >
                  {featured.body}
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* ── Facts grid ── */}
      <section className="px-6 py-12 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex flex-col gap-6 border-t border-b py-8 md:flex-row md:items-end md:justify-between"
              style={{ borderColor: "var(--border)" }}>
              <h2
                className="font-display text-3xl md:text-4xl"
                style={{ color: "var(--ink)" }}
              >
                Six vérités qui font frissonner
              </h2>
              <p
                className="max-w-sm font-body text-sm"
                style={{ color: "var(--ink-muted)" }}
              >
                De l&apos;anatomie secrète aux records officiels, un florilège
                choisi pour étonner les connaisseurs comme les nouveaux
                familiers du chat.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
            {facts.map((fact: Fact, i: number) => (
              <Reveal key={fact.n} delay={0.06 * (i % 2)}>
                <article
                  className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] p-8 transition-transform duration-500 md:p-10"
                  style={{
                    background: "var(--surface-raised)",
                    border: "1px solid var(--border)",
                    boxShadow: "var(--shadow-soft)",
                  }}
                >
                  <div
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                    style={{ background: "var(--accent)" }}
                  />
                  <div className="flex items-start justify-between">
                    <span
                      className="font-display text-5xl leading-none md:text-6xl"
                      style={{ color: "var(--taupe-deep)" }}
                    >
                      {fact.n}
                    </span>
                    <span
                      className="rounded-full px-3 py-1 font-body text-[0.65rem] uppercase tracking-[0.22em]"
                      style={{
                        background: "var(--cream-deep)",
                        color: "var(--ink-soft)",
                      }}
                    >
                      {fact.category}
                    </span>
                  </div>

                  <h3
                    className="mt-8 font-display text-2xl leading-snug md:text-3xl"
                    style={{ color: "var(--ink)" }}
                  >
                    {fact.title}
                  </h3>

                  <p
                    className="mt-4 flex-1 font-body text-base leading-relaxed"
                    style={{ color: "var(--ink-soft)" }}
                  >
                    {fact.body}
                  </p>

                  <div
                    className="mt-8 flex items-baseline gap-3 border-t pt-6"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span
                      className="font-display text-4xl md:text-5xl"
                      style={{ color: "var(--accent)" }}
                    >
                      {fact.figure}
                    </span>
                    <span
                      className="font-body text-xs uppercase tracking-[0.18em]"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {fact.unit}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pullquote ── */}
      <section className="px-6 py-20 md:px-10 md:py-32">
        <Reveal>
          <figure className="mx-auto max-w-4xl text-center">
            <span
              aria-hidden
              className="font-display text-7xl leading-none md:text-9xl"
              style={{ color: "var(--amber-glow)" }}
            >
              “
            </span>
            <blockquote
              className="-mt-6 font-display text-3xl leading-tight md:text-5xl text-balance"
              style={{ color: "var(--ink)" }}
            >
              Le temps passé avec un chat n&apos;est jamais perdu. Il se
              dépose, doux, dans la mémoire du corps.
            </blockquote>
            <figcaption
              className="mt-8 font-body text-sm uppercase tracking-[0.28em]"
              style={{ color: "var(--ink-muted)" }}
            >
              Carnet de bord — Meow Meow
            </figcaption>
          </figure>
        </Reveal>
      </section>

      <ClosingCTA />
    </main>
  );
}
