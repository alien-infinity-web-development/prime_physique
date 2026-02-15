"use client";

import Container from "./Container";
import SectionHeader from "./SectionHeader";
import { pricing } from "@/content/site";
import { Card } from "./Card";
import Button from "./Button";
import { motion } from "framer-motion";

export default function Pricing() {
  return (
    <section className="bg-zinc-950">
      <Container className="py-16 sm:py-20">
        <SectionHeader
          eyebrow="Membership"
          title="Simple pricing. Strong results."
          desc="Choose the plan that fits your lifestyle. Upgrade anytime."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pricing.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
            >
              <Card
                className={[
                  "h-full",
                  p.highlight ? "border-emerald-400/40 bg-emerald-500/5" : "",
                ].join(" ")}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-lg font-extrabold">{p.name}</div>
                  {p.badge ? (
                    <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-zinc-950">
                      {p.badge}
                    </span>
                  ) : null}
                </div>

                <div className="mt-4 flex items-end gap-2">
                  <div className="text-4xl font-extrabold">{p.price}</div>
                  <div className="pb-1 text-sm text-zinc-300">{p.period}</div>
                </div>

                <ul className="mt-5 grid gap-2 text-sm text-zinc-200">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Button
                    href="#"
                    variant={p.highlight ? "primary" : "secondary"}
                    className="w-full"
                  >
                    Get Started
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-sm text-zinc-400">
          Tip: Start with Pro if you want consistent classes and faster results.
        </p>
      </Container>
    </section>
  );
}