"use client";

import { about, profile } from "@/lib/data";

export default function AboutContent() {
  const parts = profile.name.split(" ");
  const first = parts[0] || profile.name;
  const rest = parts.slice(1).join(" ");

  return (
    <div className="space-y-5">
      <h1 className="flex flex-wrap items-center gap-3 font-serif text-4xl leading-tight text-brown dark:text-cream">
        <span>{first}</span>
        {rest && (
          <>
            <span className="h-px w-10 bg-brown/50 dark:bg-cream/50" />
            <span>{rest}</span>
          </>
        )}
      </h1>

      <div className="space-y-3">
        {about.intro.map((p, i) => (
          <p key={i} className="text-sm leading-relaxed text-brown/80 dark:text-cream/80">
            {p}
          </p>
        ))}
      </div>

      <p className="text-sm leading-relaxed text-brown/80 dark:text-cream/80">
        工作之外, 我喜欢拍照和探索新地方。可以通过{" "}
        {profile.socials.map((s, i) => (
          <span key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-orange underline decoration-orange/40 underline-offset-2 hover:decoration-orange"
            >
              {s.label}
            </a>
            {i < profile.socials.length - 1 ? " · " : ""}
          </span>
        ))}{" "}
        与我联系。
      </p>

      <div className="rounded-md border border-brown/25 dark:border-cream/20">
        <div className="border-b border-brown/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-brown/60 dark:border-cream/15 dark:text-cream/60">
          Current Focus
        </div>
        <ul className="space-y-2 p-4">
          {about.currentFocus.map((f, i) => (
            <li key={i} className="flex gap-2 text-sm text-brown/85 dark:text-cream/85">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-brown/60 dark:text-cream/60">
          Skills
        </p>
        <div className="flex flex-wrap gap-2">
          {about.skills.map((s) => (
            <span
              key={s}
              className="rounded border border-brown/25 px-2.5 py-1 text-xs text-brown/80 dark:border-cream/20 dark:text-cream/80"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
