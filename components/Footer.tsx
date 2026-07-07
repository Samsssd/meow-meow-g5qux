import Link from "next/link";
import { Cat, Heart } from "lucide-react";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/races", label: "Races" },
  { href: "/soins", label: "Soins" },
  { href: "/comportement", label: "Comportement" },
  { href: "/curiosites", label: "Curiosités" },
] as const;

const sectionLinks = [
  { href: "/races", title: "Races", items: [
    { href: "/races", label: "Toutes les races" },
    { href: "/comportement", label: "Comprendre le caractère" },
  ]},
  { href: "/soins", title: "Soins & hygiène", items: [
    { href: "/soins", label: "Conseils de soins" },
    { href: "/comportement", label: "Santé comportementale" },
  ]},
  { href: "/curiosites", title: "Curiosités félines", items: [
    { href: "/curiosites", label: "Faits insolites" },
    { href: "/comportement", label: "Le langage des chats" },
  ]},
] as const;

export function Footer() {
  return (
    <footer
      className="relative mt-[var(--space-2xl)] overflow-hidden border-t"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-sunken)" }}
    >
      {/* Decorative top flourish */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--amber), transparent)",
        }}
      />

      <div className="mx-auto max-w-6xl px-6 pt-[var(--space-lg)] pb-[var(--space-md)]">
        {/* Top: brand + columns */}
        <div className="grid gap-[var(--space-md)] md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <span
                className="grid h-11 w-11 place-items-center rounded-full"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--amber-glow)",
                }}
              >
                <Cat className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <span className="flex flex-col leading-none">
                <span
                  className="font-display text-2xl"
                  style={{ color: "var(--ink)" }}
                >
                  Meow Meow
                </span>
                <span
                  className="font-body text-[0.7rem] uppercase tracking-[0.22em]"
                  style={{ color: "var(--ink-muted)" }}
                >
                  L&apos;univers félin
                </span>
              </span>
            </Link>
            <p
              className="max-w-xs text-pretty text-sm"
              style={{ color: "var(--ink-soft)" }}
            >
              Un journal passionné pour les amoureux des chats&nbsp;: races,
              soins, comportements et curiosités, racontés avec tendresse.
            </p>
            <div
              className="inline-flex items-center gap-2 self-start rounded-full px-3.5 py-1.5 text-xs"
              style={{
                backgroundColor: "var(--surface-raised)",
                color: "var(--ink-soft)",
                border: "1px solid var(--border)",
              }}
            >
              <Heart
                className="h-3.5 w-3.5"
                strokeWidth={1.8}
                style={{ color: "var(--rose)" }}
              />
              <span>Fait avec amour pour les matous</span>
            </div>
          </div>

          {/* Link columns */}
          {sectionLinks.map((section) => (
            <nav key={section.href} className="flex flex-col gap-3">
              <h3
                className="font-display text-lg"
                style={{ color: "var(--ink)" }}
              >
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {section.items.map((item) => (
                  <li key={item.href + item.label}>
                    <Link
                      href={item.href}
                      className="group relative inline-flex w-fit items-center text-sm transition-colors"
                      style={{ color: "var(--ink-soft)" }}
                    >
                      <span
                        className="mr-0 inline-block h-px transition-all duration-300 group-hover:mr-2 group-hover:w-3"
                        style={{ backgroundColor: "var(--amber)" }}
                      />
                      <span className="transition-colors duration-300 group-hover:text-[var(--ink)]">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Middle divider */}
        <div
          className="my-[var(--space-md)] h-px w-full"
          style={{ backgroundColor: "var(--border)" }}
        />

        {/* Primary nav strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm uppercase tracking-[0.18em] transition-colors duration-300 hover:text-[var(--ink)]"
              style={{
                color: "var(--ink-muted)",
                borderLeft:
                  i === 0 ? "none" : "1px solid var(--border)",
                paddingLeft: i === 0 ? 0 : "var(--space-sm)",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-[var(--space-md)] flex flex-col items-center justify-between gap-3 border-t pt-[var(--space-sm)] text-center sm:flex-row sm:text-left"
          style={{ borderColor: "var(--border)" }}
        >
          <p
            className="font-body text-xs"
            style={{ color: "var(--ink-muted)" }}
          >
            &copy; {new Date().getFullYear()} Meow Meow &middot; L&apos;art de vivre avec les chats
          </p>
          <p
            className="font-display text-sm italic"
            style={{ color: "var(--amber)" }}
          >
            «&nbsp;Un chat est un mystère résolu par lui-même.&nbsp;»
          </p>
        </div>
      </div>

      {/* Bottom paw line */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full"
        style={{
          background:
            "linear-gradient(90deg, var(--ink) 0%, var(--ink-soft) 40%, var(--amber) 70%, var(--rose) 100%)",
        }}
      />
    </footer>
  );
}
