import Link from "next/link";
import { breeds } from "@/lib/catalog/breeds";
import { BreedGrid } from "@/components/BreedGrid";

export const metadata = {
  title: "Les Races Félines — Meow Meow",
  description:
    "Un panorama élégant des races de chats : origines, tempérament, espérance de vie et traits de caractère pour choisir ou simplement admirer.",
};

export default async function RacesPage() {
  const count = breeds.length;

  return (
    <main className="min-h-screen bg-[var(--bg)]">
      {/* ── Editorial header ── */}
      <header className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pt-28 pb-20 md:pt-36 md:pb-28">
          <div className="grid gap-12 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-7">
              <p className="mb-6 flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.35em] text-[var(--ink-muted)]">
                <span className="inline-block h-px w-10 bg-[var(--accent)]" />
                Le catalogue des races
              </p>
              <h1 className="font-display text-5xl leading-[0.95] text-[var(--ink)] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                Les Races
                <br />
                <span className="italic text-[var(--accent)]">Félines</span>
              </h1>
            </div>
            <div className="md:col-span-5 md:pt-6">
              <p className="text-lg leading-relaxed text-[var(--ink-soft)]">
                Du majestueux Maine Coon à l&apos;énigmatique Sphynx, chaque race
                porte un tempérament, une histoire et une silhouette qui lui
                appartiennent. Parcourez ce panorama pour découvrir le caractère
                qui sommeille derrière chaque regard.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                <div>
                  <div className="font-display text-3xl text-[var(--ink)]">
                    {count}
                  </div>
                  <div className="text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                    Races répertoriées
                  </div>
                </div>
                <div>
                  <div className="font-display text-3xl text-[var(--ink)]">
                    5
                  </div>
                  <div className="text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                    Familles de caractère
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-px w-full bg-[var(--border)]" />
      </header>

      {/* ── Breed grid (interactive island) ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <BreedGrid breeds={breeds} />
      </section>

      {/* ── Closing note ── */}
      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-sunken)] px-8 py-14 md:px-16 md:py-20">
          <p className="font-display text-3xl leading-snug text-[var(--ink)] md:text-4xl">
            «&nbsp;Un chat, quelle que soit sa race, conserve toujours une part
            de mystère — c&apos;est précisément ce qui le rend
            inoubliable.&nbsp;»
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-soft)]">
              Envie d&apos;aller plus loin ? Plongez dans les curiosités qui
              font du chat une créature à part entière.
            </p>
            <Link
              href="/curiosites"
              className="group inline-flex items-center gap-2 self-start rounded-[var(--radius-full)] border border-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--ink)] hover:text-[var(--surface-raised)]"
            >
              Lire les curiosités
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
