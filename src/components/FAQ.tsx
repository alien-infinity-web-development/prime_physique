"use client";

import Container from "./Container";
import SectionHeader from "./SectionHeader";
import { faqs } from "@/content/site";
import { Card } from "./Card";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-zinc-950">
      <Container className="py-16 sm:py-20">
        <SectionHeader
          eyebrow="FAQ"
          title="Everything you need to know"
          desc="If you’re unsure, start with a free assessment and we’ll guide you."
        />

        <div className="mt-10 grid gap-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Card key={f.q} className="p-0">
                <button
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <div className="font-semibold">{f.q}</div>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 text-zinc-300 transition",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen ? (
                  <div className="px-6 pb-6 text-sm text-zinc-300">{f.a}</div>
                ) : null}
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}