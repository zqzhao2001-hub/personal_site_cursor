"use client";

// 白色线条图标, 1:1 参考图片风格。统一 24x24 viewBox。
const s = {
  fill: "none",
  stroke: "#f3ede2",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconAbout() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="6" y="3" width="12" height="18" rx="1" {...s} />
      <circle cx="12" cy="7.5" r="1.4" fill="#f3ede2" stroke="none" />
      <line x1="12" y1="11" x2="12" y2="16.5" {...s} />
    </svg>
  );
}

export function IconBlog() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="4" y="4" width="16" height="16" rx="1" {...s} />
      <line x1="7.5" y1="9" x2="16.5" y2="9" {...s} />
      <line x1="7.5" y1="12.5" x2="16.5" y2="12.5" {...s} />
      <line x1="7.5" y1="16" x2="13" y2="16" {...s} />
    </svg>
  );
}

export function IconContact() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="5" width="18" height="14" rx="1" {...s} />
      <path d="M3.5 6.5L12 13l8.5-6.5" {...s} />
    </svg>
  );
}

export function IconExperience() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <circle cx="6" cy="6.5" r="1.2" fill="#f3ede2" stroke="none" />
      <circle cx="6" cy="12" r="1.2" fill="#f3ede2" stroke="none" />
      <circle cx="6" cy="17.5" r="1.2" fill="#f3ede2" stroke="none" />
      <line x1="10" y1="6.5" x2="19" y2="6.5" {...s} />
      <line x1="10" y1="12" x2="19" y2="12" {...s} />
      <line x1="10" y1="17.5" x2="19" y2="17.5" {...s} />
    </svg>
  );
}

export function IconHelp() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="5" y="3" width="14" height="18" rx="1" {...s} />
      <path d="M9.5 9a2.5 2.5 0 1 1 3.4 2.3c-0.8 0.4-0.9 0.8-0.9 1.7" {...s} />
      <circle cx="12" cy="16.5" r="1" fill="#f3ede2" stroke="none" />
    </svg>
  );
}

export function IconWorks() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3.5" y="7" width="17" height="12" rx="1" {...s} />
      <path d="M9 7V5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V7" {...s} />
    </svg>
  );
}
