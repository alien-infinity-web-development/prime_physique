import Container from "./Container";
import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="font-extrabold text-lg">
              <span className="text-emerald-400">Prime</span>Physique
            </div>
            <p className="mt-2 text-sm text-zinc-300">
              {site.tagline} Train with coaches who care about progress, not gimmicks.
            </p>
          </div>

          <div className="text-sm">
            <div className="font-semibold">Quick Links</div>
            <div className="mt-3 grid gap-2 text-zinc-300">
              <Link href="/#programs" className="hover:text-white">Programs</Link>
              <Link href="/#pricing" className="hover:text-white">Membership</Link>
              <Link href="/#trainers" className="hover:text-white">Trainers</Link>
              <Link href="/#contact" className="hover:text-white">Contact</Link>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold">Hours</div>
            <div className="mt-3 grid gap-1 text-zinc-300">
              {site.hours.map((h) => (
                <div key={h.label} className="flex justify-between gap-6">
                  <span>{h.label}</span>
                  <span className="text-zinc-200">{h.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 text-zinc-300">
              <div className="font-semibold">Location</div>
              <p className="mt-1">{site.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Mockup website • Built with Next.js + Tailwind + Framer Motion</p>
        </div>
      </Container>
    </footer>
  );
}