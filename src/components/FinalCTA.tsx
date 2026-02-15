import Container from "./Container";
import Button from "./Button";
import { site } from "@/content/site";

export default function FinalCTA() {
  return (
    <section className="bg-zinc-950">
      <Container className="py-16 sm:py-20">
        <div className="rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(16,185,129,0.16),rgba(59,130,246,0.08),rgba(0,0,0,0.35))] p-8 sm:p-10">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-widest text-emerald-400 uppercase">
              Start today
            </div>
            <h3 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Claim your 7-day trial and train with a plan.
            </h3>
            <p className="mt-3 text-zinc-300">
              We’ll help you pick the right program, set your baseline, and build consistency.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button href="/#pricing">See Membership</Button>
              <Button href={site.whatsappLink} variant="secondary">
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}