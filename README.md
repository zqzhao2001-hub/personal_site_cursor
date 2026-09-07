# 个人作品集网站

模仿桌面操作系统 (desktop-style) 风格的个人作品集, 含关于我 / 简历 / 作品三个窗口应用, 支持深色模式与可拖拽窗口。

## 技术栈

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS
- Framer Motion (窗口拖拽 / 动画)

## 本地开发

```bash
npm install
npm run dev
```

打开 http://localhost:4000

## 生产运行

```bash
npm run build
npm run start
```

或一键启动:

```bash
./start.sh
```

## 替换为你自己的内容

所有个人信息集中在 `lib/data.ts`, 只需修改这一个文件:

- `profile`: 姓名 / 头衔 / 社交链接
- `about`: 简介文字与技能标签
- `resume`: 经历时间线
- `works`: 作品卡片 (标题 / 分类 / 描述 / 外链 / 标签)

## 部署 Vercel

1. 推送到 GitHub
2. 在 Vercel 导入仓库, 保持默认设置即可, 自动构建部署
