"use client";

import { useMemo, useState } from "react";
import Container from "./Container";
import SectionHeader from "./SectionHeader";
import { testimonials } from "@/content/site";
import { Card } from "./Card";
import Button from "./Button";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {
  const items = useMemo(() => testimonials, []);
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((i) => (i - 1 + items.length) % items.length);
  const next = () => setIdx((i) => (i + 1) % items.length);

  const t = items[idx];

  return (
    <section className="bg-zinc-950">
      <Container className="py-16 sm:py-20">
        <SectionHeader
          eyebrow="Results"
          title="Members who made it happen"
          desc="Real people. Real consistency. Real progress."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <Card className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <div className="text-sm text-emerald-400 font-semibold">{t.title}</div>
                <p className="mt-3 text-lg font-semibold leading-relaxed">
                  “{t.quote}”
                </p>
                <div className="mt-4 text-sm text-zinc-300">- {t.name}</div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex gap-2">
              <Button variant="secondary" onClick={prev}>Previous</Button>
              <Button variant="secondary" onClick={next}>Next</Button>
            </div>

            <div className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-emerald-500/15 blur-3xl" />
          </Card>

          <Card>
            <div className="text-sm font-semibold">Why people stay</div>
            <ul className="mt-3 grid gap-2 text-sm text-zinc-300">
              <li>• Coaching that corrects form, not just motivation</li>
              <li>• Programs you can follow without confusion</li>
              <li>• Community that keeps you consistent</li>
            </ul>
            <div className="mt-6">
              <Button href="/#contact" className="w-full">Talk to a Coach</Button>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}