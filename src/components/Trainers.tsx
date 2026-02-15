import Container from "./Container";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { trainers } from "@/content/site";
import { Card } from "./Card";

export default function Trainers() {
  return (
    <section className="bg-zinc-950">
      <Container className="py-16 sm:py-20">
        <SectionHeader
          eyebrow="Coaches"
          title="Trainers who push you - safely"
          desc="Form-first coaching, smart programming, and a team that tracks your progress."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {trainers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.05}>
              <Card className="h-full">
                <div className="text-lg font-extrabold">{t.name}</div>
                <div className="mt-1 text-sm text-emerald-400 font-semibold">
                  {t.role}
                </div>
                <p className="mt-3 text-sm text-zinc-300">{t.bio}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-zinc-900/60 px-3 py-1 text-xs text-zinc-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}