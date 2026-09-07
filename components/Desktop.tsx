"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import MenuBar from "./MenuBar";
import Window from "./Window";
import AboutContent from "./content/AboutContent";
import ResumeContent from "./content/ResumeContent";
import WorksContent from "./content/WorksContent";
import BlogContent from "./content/BlogContent";
import ContactContent from "./content/ContactContent";
import HelpContent from "./content/HelpContent";
import {
  IconAbout,
  IconBlog,
  IconContact,
  IconExperience,
  IconHelp,
  IconWorks,
} from "./DockIcons";

type AppId = "about" | "blog" | "contact" | "experience" | "help" | "works";

type AppDef = {
  id: AppId;
  title: string;
  Icon: () => JSX.Element;
  initial: { x: number; y: number; w: number; h: number };
  render: () => JSX.Element;
};

// Dock 顺序对应参考图片: About Blog Contact Experience Help Works
const APPS: AppDef[] = [
  {
    id: "about",
    title: "About",
    Icon: IconAbout,
    initial: { x: 460, y: 70, w: 460, h: 540 },
    render: () => <AboutContent />,
  },
  {
    id: "blog",
    title: "Blog",
    Icon: IconBlog,
    initial: { x: 360, y: 100, w: 460, h: 500 },
    render: () => <BlogContent />,
  },
  {
    id: "contact",
    title: "Contact",
    Icon: IconContact,
    initial: { x: 420, y: 140, w: 420, h: 440 },
    render: () => <ContactContent />,
  },
  {
    id: "experience",
    title: "Experience",
    Icon: IconExperience,
    initial: { x: 300, y: 120, w: 480, h: 520 },
    render: () => <ResumeContent />,
  },
  {
    id: "help",
    title: "Help",
    Icon: IconHelp,
    initial: { x: 480, y: 130, w: 420, h: 440 },
    render: () => <HelpContent />,
  },
  {
    id: "works",
    title: "Works",
    Icon: IconWorks,
    initial: { x: 220, y: 90, w: 560, h: 560 },
    render: () => <WorksContent />,
  },
];

// 桌面文件图标 (1:1 复刻参考图片左侧一列)
type DeskKind = "folder" | "envelope" | "file";
const DESK_FILES: { id: AppId; label: string; kind: DeskKind }[] = [
  { id: "works", label: "works", kind: "folder" },
  { id: "blog", label: "blog", kind: "folder" },
  { id: "experience", label: "experience", kind: "folder" },
  { id: "contact", label: "contact", kind: "envelope" },
  { id: "about", label: "about.txt", kind: "file" },
  { id: "help", label: "readme.md", kind: "file" },
];

// 深砖红文件夹 + 左上翻页小标签
function FolderGlyph() {
  return (
    <svg viewBox="0 0 52 44" className="h-11 w-14 drop-shadow-sm">
      <rect x="8" y="3" width="16" height="7" rx="1.5" fill="#f3ede2" />
      <path
        d="M3 8h46c1.1 0 2 .9 2 2v29c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V10c0-1.1.9-2 2-2z"
        fill="#a5390f"
      />
      <path d="M3 8h13l3 4H1V10c0-1.1.9-2 2-2z" fill="#c2410c" />
    </svg>
  );
}

// 米白信封方块
function EnvelopeGlyph() {
  return (
    <svg viewBox="0 0 44 44" className="h-11 w-11 drop-shadow-sm">
      <rect x="4" y="6" width="36" height="32" rx="2" fill="#f3ede2" />
      <path d="M12 16h20v13H12z" fill="none" stroke="#3f1f0f" strokeWidth="2" />
      <path d="M12 16l10 8 10-8" fill="none" stroke="#3f1f0f" strokeWidth="2" />
    </svg>
  );
}

// 米白文件 + 右上折角 + 横线
function FileGlyph() {
  return (
    <svg viewBox="0 0 40 46" className="h-11 w-10 drop-shadow-sm">
      <path
        d="M6 3h20l10 10v29c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2z"
        fill="#f3ede2"
      />
      <path d="M26 3l10 10H28c-1.1 0-2-.9-2-2V3z" fill="#d9cdb8" />
      <g stroke="#b8a988" strokeWidth="2" strokeLinecap="round">
        <line x1="11" y1="22" x2="29" y2="22" />
        <line x1="11" y1="28" x2="29" y2="28" />
        <line x1="11" y1="34" x2="23" y2="34" />
      </g>
    </svg>
  );
}

export default function Desktop() {
  const [wins, setWins] = useState<
    { id: AppId; z: number; minimized: boolean; maximized: boolean }[]
  >([]);
  const [topZ, setTopZ] = useState(10);

  const open = useCallback(
    (id: AppId) => {
      setWins((prev) => {
        const nz = topZ + 1;
        setTopZ(nz);
        const existing = prev.find((w) => w.id === id);
        if (existing)
          return prev.map((w) =>
            w.id === id ? { ...w, z: nz, minimized: false } : w
          );
        return [...prev, { id, z: nz, minimized: false, maximized: false }];
      });
    },
    [topZ]
  );

  const close = useCallback((id: AppId) => {
    setWins((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const focus = useCallback(
    (id: AppId) => {
      setWins((prev) => {
        const nz = topZ + 1;
        setTopZ(nz);
        return prev.map((w) => (w.id === id ? { ...w, z: nz } : w));
      });
    },
    [topZ]
  );

  const minimize = useCallback((id: AppId) => {
    setWins((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
  }, []);

  const toggleMax = useCallback((id: AppId) => {
    setWins((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w))
    );
  }, []);

  return (
    <main className="desktop-bg relative h-screen w-screen overflow-hidden pt-8">
      <MenuBar />

      {/* 桌面文件图标 */}
      <div className="absolute left-3 top-11 flex flex-col gap-5">
        {DESK_FILES.map((f) => (
          <button
            key={f.label}
            onDoubleClick={() => open(f.id)}
            onClick={() => open(f.id)}
            className="group flex w-24 flex-col items-center gap-1.5 rounded-lg p-2 no-select transition hover:bg-white/15"
          >
            <span className="flex h-11 items-end justify-center">
              {f.kind === "folder" ? (
                <FolderGlyph />
              ) : f.kind === "envelope" ? (
                <EnvelopeGlyph />
              ) : (
                <FileGlyph />
              )}
            </span>
            <span className="text-[13px] font-medium leading-tight text-cream drop-shadow">
              {f.label}
            </span>
          </button>
        ))}
      </div>

      {/* 窗口 */}
      <AnimatePresence>
        {wins
          .filter((w) => !w.minimized)
          .map((w) => {
            const app = APPS.find((a) => a.id === w.id)!;
            return (
              <Window
                key={w.id}
                id={w.id}
                title={app.title}
                z={w.z}
                initial={app.initial}
                maximized={w.maximized}
                onClose={() => close(w.id)}
                onFocus={() => focus(w.id)}
                onMinimize={() => minimize(w.id)}
                onToggleMax={() => toggleMax(w.id)}
              >
                {app.render()}
              </Window>
            );
          })}
      </AnimatePresence>

      {/* 底部 Dock - 1:1 复刻: 米白容器 + 深砖红方形图标 */}
      <div className="fixed bottom-4 left-1/2 z-[9998] flex -translate-x-1/2 items-center gap-3 rounded-xl bg-cream/95 px-4 py-3 shadow-2xl dark:bg-brown-2/95">
        {APPS.map((app) => {
          const isOpen = wins.some((w) => w.id === app.id);
          return (
            <button
              key={app.id}
              onClick={() => open(app.id)}
              className="group relative flex flex-col items-center no-select"
              aria-label={app.title}
            >
              {/* 悬停提示 */}
              <span className="pointer-events-none absolute -top-11 whitespace-nowrap rounded-md bg-cream px-3 py-1 text-xs font-medium text-brown opacity-0 shadow-md transition group-hover:opacity-100 dark:bg-cream dark:text-brown">
                {app.title}
                <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-cream" />
              </span>

              {/* 方形图标 */}
              <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-orange-deep transition group-hover:bg-orange">
                <app.Icon />
              </span>

              {/* 打开指示小方点 */}
              <span
                className={`mt-1 h-1.5 w-1.5 bg-orange-deep transition ${
                  isOpen ? "opacity-100" : "opacity-0"
                }`}
              />
            </button>
          );
        })}
      </div>
    </main>
  );
}
