"use client";

import { profile } from "@/lib/data";

export default function ContactContent() {
  return (
    <div className="space-y-5">
      <h1 className="font-serif text-3xl text-brown dark:text-cream">Contact</h1>
      <p className="text-sm leading-relaxed text-brown/80 dark:text-cream/80">
        有合作、项目或任何想聊的, 欢迎随时联系我。
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="inline-block rounded bg-brown px-4 py-2 text-sm font-medium text-cream transition hover:bg-brown-2 dark:bg-orange dark:hover:bg-orange-deep"
      >
        {profile.email}
      </a>
      <div className="flex flex-col gap-2 pt-2">
        {profile.socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-orange underline decoration-orange/40 underline-offset-2 hover:decoration-orange"
          >
            {s.label} →
          </a>
        ))}
      </div>
    </div>
  );
}
