"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Container from "./Container";
import Button from "./Button";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";
import { Menu, X } from "lucide-react";

type NavItem = { href: string; label: string };

const NAV: NavItem[] = [
  { href: "/#programs", label: "Programs" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#trainers", label: "Trainers" },
  { href: "/#testimonials", label: "Results" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState<string>("");

  // Track hash so active link can highlight on same page
  useEffect(() => {
    const updateHash = () => setHash(window.location.hash || "");
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  // Prevent background scroll when mobile menu is open (optional)
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const activeHref = useMemo(() => {
    // Example: "/#programs" if currently on homepage and hash is "#programs"
    if (pathname === "/" && hash) return `/${hash}`;
    return pathname;
  }, [pathname, hash]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        "border-b border-white/10",
        "bg-zinc-950/80 backdrop-blur"
      )}
    >
      <Container className="flex items-center justify-between py-4">
        {/* Brand */}
        <Link
          href="/"
          className="font-extrabold tracking-tight text-lg select-none"
          onClick={() => setOpen(false)}
        >
          <span className="text-emerald-400">Prime</span>Physique
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            const isActive = activeHref === item.href || activeHref === item.href.split("#")[0];
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-900 transition",
                  isActive && "bg-zinc-900 text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            href={site.whatsappLink}
            variant="secondary"
            className="hidden sm:inline-flex"
          >
            WhatsApp
          </Button>

          <Button href="/#pricing" className="hidden sm:inline-flex">
            Join Now
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-xl border border-white/10 bg-zinc-900/40 p-2 hover:bg-zinc-900"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile dropdown */}
      {open ? (
        <div className="md:hidden border-t border-white/10 bg-zinc-950/95 backdrop-blur">
          <Container className="py-3">
            <div className="grid gap-1">
              {NAV.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-xl px-3 py-3 text-sm text-zinc-200 hover:bg-zinc-900",
                      isActive && "bg-zinc-900 text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-3 grid gap-2">
              <Button href={site.whatsappLink} variant="secondary" className="w-full">
                WhatsApp
              </Button>
              <Button href="/#pricing" className="w-full">
                Join Now
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
