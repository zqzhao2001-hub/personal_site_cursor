"use client";

import { works } from "@/lib/data";

export default function WorksContent() {
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl text-brown dark:text-cream">作品</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {works.map((w) => (
          <a
            key={w.title}
            href={w.href}
            target="_blank"
            rel="noreferrer"
            className="group overflow-hidden rounded-lg border border-brown/25 bg-cream-2 transition hover:-translate-y-1 hover:shadow-lg dark:border-cream/15 dark:bg-black/20"
          >
            <div className="flex h-28 items-center justify-center bg-orange/15 font-serif text-4xl text-orange/60">
              {w.title.slice(0, 1)}
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-brown dark:text-cream">
                  {w.title}
                </h3>
                <span className="text-xs text-brown/40 transition group-hover:text-orange dark:text-cream/40">
                  ↗
                </span>
              </div>
              <p className="text-xs text-orange">{w.category}</p>
              <p className="mt-1 text-xs leading-relaxed text-brown/70 dark:text-cream/70">
                {w.desc}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {w.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-brown/20 px-2 py-0.5 text-[10px] text-brown/60 dark:border-cream/15 dark:text-cream/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
