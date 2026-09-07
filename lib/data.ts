// 所有个人内容集中在这里, 之后只需修改本文件即可替换为真实信息。

export const profile = {
  name: "你的名字",
  title: "全栈开发者 / 设计师",
  location: "中国",
  tagline: "把复杂的想法, 做成清晰、可靠、快速的产品。",
  avatar: "/avatar.png",
  email: "you@example.com",
  socials: [
    { label: "GitHub", href: "https://github.com/yourname" },
    { label: "LinkedIn", href: "https://linkedin.com/in/yourname" },
    { label: "Email", href: "mailto:you@example.com" },
  ],
};

export const about = {
  intro: [
    "这里是一段个人简介占位文字。介绍你是谁、擅长什么、正在做什么。",
    "你可以写两到三段, 讲讲你的经历方向、兴趣爱好, 让访客快速认识你。",
  ],
  currentFocus: [
    "正在做的第一件事, 占位描述。",
    "正在做的第二件事, 占位描述。",
    "正在做的第三件事, 占位描述。",
  ],
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Tailwind CSS",
    "UI/UX",
    "PostgreSQL",
    "Git",
  ],
};

export type ResumeItem = {
  period: string;
  role: string;
  org: string;
  desc: string;
  kind: "work" | "edu";
};

export const resume: ResumeItem[] = [
  {
    period: "2024 - 至今",
    role: "高级前端工程师",
    org: "某科技公司",
    desc: "负责核心产品的前端架构与体验优化 (占位描述)。",
    kind: "work",
  },
  {
    period: "2022 - 2024",
    role: "全栈工程师",
    org: "某创业团队",
    desc: "从 0 到 1 搭建产品, 覆盖前后端与部署 (占位描述)。",
    kind: "work",
  },
  {
    period: "2018 - 2022",
    role: "计算机科学 学士",
    org: "某大学",
    desc: "主修软件工程, 参与多个开源与竞赛项目 (占位描述)。",
    kind: "edu",
  },
];

export const blog = {
  posts: [
    { title: "第一篇文章标题占位", date: "2026-01-01", excerpt: "文章摘要占位文字。" },
    { title: "第二篇文章标题占位", date: "2026-02-01", excerpt: "文章摘要占位文字。" },
    { title: "第三篇文章标题占位", date: "2026-03-01", excerpt: "文章摘要占位文字。" },
  ],
};

export const helpItems = [
  "双击桌面图标或点击底部 Dock 打开窗口",
  "拖拽窗口标题栏可移动窗口",
  "点击标题栏 □ 或双击标题栏可最大化/还原",
  "点击右上角太阳/月亮图标切换深浅色",
];

export type Work = {
  title: string;
  category: string;
  desc: string;
  href: string;
  thumb: string;
  tags: string[];
};

export const works: Work[] = [
  {
    title: "项目一",
    category: "个人网站",
    desc: "一个作品的简短描述占位文字。",
    href: "https://example.com",
    thumb: "/works/work-1.svg",
    tags: ["Next.js", "Tailwind"],
  },
  {
    title: "项目二",
    category: "Web 应用",
    desc: "一个作品的简短描述占位文字。",
    href: "https://example.com",
    thumb: "/works/work-2.svg",
    tags: ["React", "Node.js"],
  },
  {
    title: "项目三",
    category: "开源项目",
    desc: "一个作品的简短描述占位文字。",
    href: "https://example.com",
    thumb: "/works/work-3.svg",
    tags: ["TypeScript"],
  },
  {
    title: "项目四",
    category: "设计",
    desc: "一个作品的简短描述占位文字。",
    href: "https://example.com",
    thumb: "/works/work-4.svg",
    tags: ["UI/UX", "Figma"],
  },
];
