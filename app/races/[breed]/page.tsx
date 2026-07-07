import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Cat, Heart, Sparkles, PawPrint } from "lucide-react";
import { breeds, getBreedBySlug, getRelatedBreeds, type Breed } from "@/lib/catalog/breeds";
import { TemperamentChart } from "@/components/TemperamentChart";
import { CareChecklist } from "@/components/CareChecklist";

type Params = { breed: string };

export async function generateStaticParams(): Promise<Params[]> {
  return breeds.map((b: Breed) => ({ breed: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { breed } = await params;
  const data = getBreedBySlug(breed);
  if (!data) return { title: "Race introuvable" };
  return {
    title: `${data.name} — caractère, soins et particularités`,
    description: data.tagline,
  };
}

export default async function BreedPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { breed } = await params;
  const data = getBreedBySlug(breed);
  if (!data) notFound();

  const related = getRelatedBreeds(data.slug, 3);

  const characteristics: { label: string; value: string }[] = [
    { label: "Taille", value: data.characteristics.taille },
    { label: "Poids", value: data.characteristics.poids },
    { label: "Espérance de vie", value: data.characteristics.esperanceVie },
    { label: "Pelage", value: data.characteristics.pelage },
    { label: "Robe", value: data.characteristics.robe },
  ];

  return (
    <main className="min-h-screen bg-[var(--bg)]">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[var(--surface-sunken)] via-[var(--cream)] to-[var(--bg)]" />
        <div
          className="absolute -right-32 -top-24 -z-10 h-[34rem] w-[34rem] rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: data.accent }}
        />
        <div className="absolute -left-40 top-40 -z-10 h-[26rem] w-[26rem] rounded-full bg-[var(--taupe)] opacity-40 blur-3xl" />

        <div className="mx-auto max-w-6xl px-6 pt-12 pb-10 md:pt-20">
          <Link
            href="/races"
            className="group inline-flex items-center gap-2 font-body text-sm text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Toutes les races
          </Link>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-body text-xs uppercase tracking-[0.18em] text-[var(--surface-raised)]"
                  style={{ backgroundColor: data.accent }}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {data.origin}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 font-body text-xs uppercase tracking-[0.18em] text-[var(--ink-soft)]">
                  <Cat className="h-3.5 w-3.5" />
                  Fiche race
                </span>
              </div>

              <h1 className="font-display text-5xl leading-[0.95] text-[var(--ink)] sm:text-6xl md:text-7xl">
                {data.name}
              </h1>
              <p className="font-display text-xl italic text-[var(--ink-soft)] md:text-2xl">
                {data.tagline}
              </p>
              <p className="max-w-xl font-body text-[1.05rem] leading-relaxed text-[var(--ink-soft)]">
                {data.description}
              </p>
            </div>

            {/* Portrait décoratif */}
            <div className="relative">
              <div
                className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] shadow-[var(--shadow-card)]"
                style={{
                  background: `linear-gradient(155deg, ${data.accent}33, var(--taupe) 55%, var(--cream-deep))`,
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-10 text-center">
                  <PawPrint
                    className="h-20 w-20 opacity-40"
                    style={{ color: data.accent }}
                    strokeWidth={1.2}
                  />
                  <span className="font-display text-2xl italic text-[var(--ink-soft)]">
                    {data.name}
                  </span>
                  <div className="flex flex-wrap justify-center gap-2">
                    {data.couleurs.slice(0, 4).map((c: string, i: number) => (
                      <span
                        key={i}
                        className="rounded-full bg-[var(--surface-raised)]/70 px-3 py-1 font-body text-xs capitalize text-[var(--ink-soft)]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-[var(--radius-xl)] ring-1 ring-inset ring-[var(--surface-raised)]/40" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Caractéristiques essentielles ── */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--border)] md:grid-cols-5">
          {characteristics.map((c) => (
            <div
              key={c.label}
              className="flex flex-col gap-2 bg-[var(--surface-raised)] px-6 py-7"
            >
              <span className="font-body text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {c.label}
              </span>
              <span className="font-display text-xl text-[var(--ink)]">{c.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tempérament + graphique ── */}
      <section className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.95fr_1.05fr] md:gap-16">
          <div className="flex flex-col gap-6">
            <span className="font-body text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Tempérament
            </span>
            <h2 className="font-display text-4xl text-[var(--ink)] md:text-5xl">
              Un caractère à part entière
            </h2>
            <p className="font-body text-[1.05rem] leading-relaxed text-[var(--ink-soft)]">
              {data.temperamentText}
            </p>

            <div className="mt-2 flex flex-wrap gap-2">
              {data.couleurs.map((c: string, i: number) => (
                <span
                  key={i}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 font-body text-xs capitalize text-[var(--ink-soft)]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-raised)] p-8 shadow-[var(--shadow-soft)] md:p-10">
            <div className="mb-7 flex items-center justify-between">
              <h3 className="font-display text-2xl text-[var(--ink)]">
                Profil comportemental
              </h3>
              <span className="font-body text-xs text-[var(--ink-muted)]">sur 5</span>
            </div>
            <TemperamentChart temperament={data.temperament} accent={data.accent} />
          </div>
        </div>
      </section>

      {/* ── Soins & entretien ── */}
      <section className="bg-[var(--surface-sunken)]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
            <div className="flex flex-col gap-6">
              <span className="font-body text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                Soins & hygiène
              </span>
              <h2 className="font-display text-4xl text-[var(--ink)] md:text-5xl">
                Prendre soin de votre {data.name}
              </h2>
              <p className="font-body text-[1.05rem] leading-relaxed text-[var(--ink-soft)]">
                Une routine adaptée garantit bien-être et longévité. Voici les
                gestes essentiels à intégrer au quotidien pour cette race.
              </p>
              <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
                <Heart className="h-5 w-5 text-[var(--rose)]" />
                <span className="font-body text-sm text-[var(--ink-soft)]">
                  Espérance de vie : {data.characteristics.esperanceVie}
                </span>
              </div>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-raised)] p-8 shadow-[var(--shadow-soft)] md:p-10">
              <CareChecklist items={data.soins} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Anecdote ── */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div
          className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] px-8 py-12 md:px-16 md:py-16"
          style={{
            background: `linear-gradient(135deg, ${data.accent}1f, var(--surface-raised) 60%)`,
          }}
        >
          <Sparkles
            className="absolute -right-6 -top-6 h-32 w-32 opacity-20"
            style={{ color: data.accent }}
            strokeWidth={1}
          />
          <div className="relative flex flex-col gap-5">
            <span className="font-body text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Le saviez-vous
            </span>
            <p className="max-w-3xl font-display text-2xl italic leading-snug text-[var(--ink)] md:text-3xl">
              « {data.anecdote} »
            </p>
          </div>
        </div>
      </section>

      {/* ── Races liées ── */}
      <section className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-body text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                Explorer
              </span>
              <h2 className="font-display text-3xl text-[var(--ink)] md:text-4xl">
                Autres races à découvrir
              </h2>
            </div>
            <Link
              href="/races"
              className="hidden shrink-0 items-center gap-2 font-body text-sm text-[var(--ink-soft)] transition-colors duration-300 hover:text-[var(--ink)] sm:inline-flex"
            >
              Voir tout
              <ArrowLeft className="h-4 w-4 rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((r: Breed) => (
              <Link
                key={r.slug}
                href={`/races/${r.slug}`}
                className="group flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-raised)] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${r.accent}26` }}
                >
                  <PawPrint
                    className="h-6 w-6"
                    style={{ color: r.accent }}
                    strokeWidth={1.6}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-2xl text-[var(--ink)]">{r.name}</h3>
                  <span className="font-body text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    {r.origin}
                  </span>
                </div>
                <p className="font-body text-sm leading-relaxed text-[var(--ink-soft)]">
                  {r.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
