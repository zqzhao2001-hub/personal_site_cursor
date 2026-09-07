"use client";

import { resume } from "@/lib/data";

export default function ResumeContent() {
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl text-brown dark:text-cream">简历</h1>
      <div className="relative space-y-6 border-l border-brown/25 pl-6 dark:border-cream/20">
        {resume.map((item, i) => (
          <div key={i} className="relative">
            <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-cream bg-orange dark:border-brown-2" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-brown dark:text-cream">
                {item.role}
              </h3>
              <span className="text-xs text-brown/50 dark:text-cream/50">
                {item.period}
              </span>
            </div>
            <p className="text-sm font-medium text-orange">{item.org}</p>
            <p className="mt-1 text-sm leading-relaxed text-brown/80 dark:text-cream/80">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
