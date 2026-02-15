"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import Button from "./Button";
import { site, perks } from "@/content/site";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.18),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.12),transparent_40%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,0.9))]" />

      <div className="absolute inset-0 -z-10">
        <Image src="/images/hero_section_bg.png" alt="Hero Background" fill priority className="object-cover" />
      </div>
            
      <div className="absolute inset-0 -z-10 bg-black/60"/>

      <Container className="relative py-16 sm:pb-24 pt-32">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold tracking-widest text-emerald-400 uppercase"
            >
              Gym & Fitness Center • {site.city}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight"
            >
              Transform your body.
              <span className="block text-emerald-400">Build discipline.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 text-zinc-300 max-w-xl"
            >
              Coach-led training, premium equipment, and a community that keeps you consistent.
              Claim a 7-day trial and start strong.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-7 flex flex-col sm:flex-row gap-3"
            >
              <Button href="/#pricing">Claim 7-Day Trial</Button>
              <Button href="/#programs" variant="secondary">
                Explore Programs
              </Button>
            </motion.div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {perks.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.05 * i }}
                  className="rounded-2xl border border-white/10 bg-zinc-900/30 p-4"
                >
                  <p.icon className="h-5 w-5 text-emerald-400" />
                  <div className="mt-2 text-sm font-semibold">{p.title}</div>
                  <div className="mt-1 text-xs text-zinc-300">{p.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative"
          >
            <div className="aspect-4/4 w-full rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(16,185,129,0.12),rgba(59,130,246,0.08),rgba(0,0,0,0.3))] p-6 shadow-2xl shadow-black/50">
              <div className="h-full w-full rounded-2xl bg-zinc-950/40 p-6 flex flex-col justify-between">
                <div>
                  <div className="text-sm font-semibold text-emerald-400">
                    Featured
                  </div>
                  <div className="mt-2 text-2xl font-extrabold tracking-tight">
                    12-Week Transformation
                  </div>
                </div>
                
                <div className="grid gap-3">
                  <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-4">
                    <div className="text-xs text-zinc-400">This week</div>
                    <div className="mt-1 text-sm font-semibold">
                      Strength • HIIT • Mobility
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-4">
                    <div className="text-xs text-zinc-400">Member result</div>
                    <div className="mt-1 text-sm font-semibold">
                      -9kg • +Strength • Better sleep
                    </div>
                  </div>
                  <Button href="#" variant="secondary" className="w-full">
                    Book a Free Assessment
                  </Button>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -top-10 -right-10 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}