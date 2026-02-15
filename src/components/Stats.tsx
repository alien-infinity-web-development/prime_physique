import Container from "./Container";
import Reveal from "./Reveal";
import { stats } from "@/content/site";

export default function Stats() {
  return (
    <section className="border-y border-white/10 bg-zinc-950">
      <Container className="py-10">
        <div className="grid gap-4 sm:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <div className="rounded-2xl border border-white/10 bg-zinc-900/30 p-5">
                <div className="text-2xl font-extrabold text-white">{s.value}</div>
                <div className="mt-1 text-sm text-zinc-300">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}