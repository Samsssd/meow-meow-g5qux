"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Cat } from "lucide-react";

const NAV_LINKS: { href: string; label: string }[] = [
  { href: "/", label: "Accueil" },
  { href: "/races", label: "Races" },
  { href: "/soins", label: "Soins" },
  { href: "/comportement", label: "Comportement" },
  { href: "/curiosites", label: "Curiosités" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        backgroundColor: scrolled ? "var(--surface-raised)" : "var(--bg)",
        borderBottom: scrolled
          ? "1px solid var(--border)"
          : "1px solid transparent",
        transition: "background-color 320ms var(--ease-out), border-color 320ms var(--ease-out)",
        boxShadow: scrolled ? "var(--shadow-soft)" : "none",
      }}
    >
      <div
        className="mx-auto flex items-center justify-between"
        style={{
          maxWidth: "1240px",
          paddingLeft: "var(--space-md)",
          paddingRight: "var(--space-md)",
          height: "76px",
        }}
      >
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Meow Meow — accueil"
        >
          <span
            className="flex items-center justify-center"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "var(--radius-full)",
              background:
                "radial-gradient(circle at 30% 25%, var(--amber-glow), var(--amber) 70%)",
              boxShadow: "var(--shadow-soft)",
              transition: "transform 360ms var(--ease-out)",
            }}
          >
            <Cat
              size={20}
              color="var(--surface-raised)"
              strokeWidth={2.2}
              style={{ transition: "transform 360ms var(--ease-out)" }}
            />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className="font-display"
              style={{
                fontSize: "1.5rem",
                fontWeight: 600,
                color: "var(--ink)",
                letterSpacing: "-0.02em",
              }}
            >
              Meow Meow
            </span>
            <span
              className="font-body"
              style={{
                fontSize: "0.68rem",
                color: "var(--ink-muted)",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                marginTop: "2px",
              }}
            >
              L&apos;univers félin
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative font-body"
                style={{
                  padding: "0.55rem 1.1rem",
                  fontSize: "0.92rem",
                  fontWeight: active ? 600 : 400,
                  color: active ? "var(--ink)" : "var(--ink-soft)",
                  borderRadius: "var(--radius-full)",
                  transition:
                    "color 240ms var(--ease-out), background-color 240ms var(--ease-out)",
                }}
                onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
                  if (!active) e.currentTarget.style.backgroundColor = "var(--surface-sunken)";
                }}
                onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
                  if (!active) e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden
                    className="absolute left-1/2 -translate-x-1/2"
                    style={{
                      bottom: "-2px",
                      width: "22px",
                      height: "2px",
                      borderRadius: "var(--radius-full)",
                      backgroundColor: "var(--accent)",
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden flex items-center justify-center"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "var(--radius-full)",
            color: "var(--ink)",
            border: "1px solid var(--border)",
            backgroundColor: "var(--surface-raised)",
          }}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile panel */}
      {open && (
        <div
          className="md:hidden"
          style={{
            borderTop: "1px solid var(--border)",
            backgroundColor: "var(--surface-raised)",
            boxShadow: "var(--shadow-soft)",
          }}
        >
          <nav
            className="mx-auto flex flex-col"
            style={{
              maxWidth: "1240px",
              padding: "var(--space-sm) var(--space-md)",
              gap: "2px",
            }}
            aria-label="Navigation mobile"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body flex items-center justify-between"
                  style={{
                    padding: "0.9rem 0.4rem",
                    fontSize: "1rem",
                    fontWeight: active ? 600 : 400,
                    color: active ? "var(--ink)" : "var(--ink-soft)",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "var(--radius-full)",
                        backgroundColor: "var(--accent)",
                      }}
                      aria-hidden
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
