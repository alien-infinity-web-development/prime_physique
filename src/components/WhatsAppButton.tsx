"use client";

import { site } from "@/content/site";

export default function WhatsAppButton() {
  return (
    <a
      href={site.whatsappLink}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-zinc-950 shadow-xl shadow-emerald-500/20 hover:bg-emerald-400"
      aria-label="Chat on WhatsApp"
    >
      WhatsApp
    </a>
  );
}