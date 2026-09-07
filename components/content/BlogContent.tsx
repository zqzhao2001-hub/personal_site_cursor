"use client";

import { blog } from "@/lib/data";

export default function BlogContent() {
  return (
    <div className="space-y-5">
      <h1 className="font-serif text-3xl text-brown dark:text-cream">Blog</h1>
      <div className="space-y-4">
        {blog.posts.map((p, i) => (
          <article
            key={i}
            className="border-b border-brown/15 pb-4 last:border-0 dark:border-cream/15"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-sm font-semibold text-brown dark:text-cream">
                {p.title}
              </h2>
              <span className="text-xs text-brown/50 dark:text-cream/50">
                {p.date}
              </span>
            </div>
            <p className="mt-1 text-sm text-brown/75 dark:text-cream/75">
              {p.excerpt}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
