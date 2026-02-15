import Container from "./Container";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { programs } from "@/content/site";
import { Card } from "./Card";

export default function Programs() {
  return (
    <section className="bg-zinc-950">
      <Container className="py-16 sm:py-20">
        <SectionHeader
          eyebrow="Programs"
          title="Training built for real progress"
          desc="Pick a program that matches your goal. We coach technique, intensity, and consistency."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <Card className="h-full">
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-3">
                    <p.icon className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-lg font-bold">{p.title}</div>
                    <p className="mt-1 text-sm text-zinc-300">{p.desc}</p>
                  </div>
                </div>
                <ul className="mt-4 grid gap-2 text-sm text-zinc-200">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {b}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}