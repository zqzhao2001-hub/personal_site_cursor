"use client";

import { useEffect, useState } from "react";
import { useTheme } from "./useTheme";

const MENUS = ["Portfolio", "File", "View"];

export default function MenuBar() {
  const { dark, toggle } = useTheme();
  const [date, setDate] = useState("");

  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      const day = d.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "2-digit",
        month: "short",
      });
      const time = d.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      });
      return `${day} ${time}`;
    };
    setDate(fmt());
    const t = setInterval(() => setDate(fmt()), 1000 * 30);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="fixed left-0 right-0 top-0 z-[9999] flex h-8 items-center justify-between border-b border-brown/15 bg-cream px-3 text-sm text-brown no-select dark:border-black/30 dark:bg-brown-2 dark:text-cream">
      <div className="flex items-center gap-1">
        <span className="mr-2 flex h-5 w-5 items-center justify-center rounded bg-orange text-xs font-black text-cream">
          w
        </span>
        {MENUS.map((m, i) => (
          <button
            key={m}
            className={`rounded px-2 py-0.5 text-[13px] transition hover:bg-brown/10 dark:hover:bg-white/10 ${
              i === 0 ? "font-semibold" : ""
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={toggle}
          className="text-base leading-none transition hover:opacity-70"
          aria-label="切换主题"
          title={dark ? "切换浅色" : "切换深色"}
        >
          {dark ? "☾" : "☀"}
        </button>
        <span className="text-[13px] tabular-nums">{date} CET</span>
      </div>
    </div>
  );
}
