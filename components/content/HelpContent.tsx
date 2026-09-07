"use client";

import { helpItems } from "@/lib/data";

export default function HelpContent() {
  return (
    <div className="space-y-5">
      <h1 className="font-serif text-3xl text-brown dark:text-cream">Help</h1>
      <p className="text-sm text-brown/80 dark:text-cream/80">
        这是一个桌面风格的个人网站, 操作方式如下:
      </p>
      <ul className="space-y-2">
        {helpItems.map((h, i) => (
          <li key={i} className="flex gap-2 text-sm text-brown/85 dark:text-cream/85">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>{h}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
