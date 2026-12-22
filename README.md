# 科研与学习

这是一个基于 Astro + TypeScript 的科研与学习网站。当前版本面向科研展示、学术分享与长期归档，包含 Research、Publications、Notes、Teaching、About 等入口。

## 跑步站维护

- 首页 `/running/`，训练日志 `/running/log/`，文章归档 `/running/archive/`。
- 在 `src/data/running.ts` 的 `runs` 数组开头追加新训练，按日期从新到旧排列。以下仅为格式示例：

```ts
{ date: '2027-01-01', km: 5, time: '32:10', pace: '6:26', bpm: 148, title: '轻松跑' },
```

日期格式为 YYYY-MM-DD，时长使用分:秒或时:分:秒，配速为每公里分:秒。平均心率 `bpm`、备注 `note` 可省略。首页总跑步里程统计所有已录入的训练，次数、总用时和月里程默认取最新收录月份。选择全部记录时，最后一项仍显示最新月里程。

每条记录会自动生成详情页。同一天多次训练时，用不同的 `suffix`（如 `'am'` 和 `'pm'`）区分网址。按公里顺序添加可选字段 `splits: [['6:20', 145], ['6:18', 149], ['6:23']]`，每项依次为该公里用时和可选的平均心率。累计时间自动计算。整公里分段齐全且有尾段读数时，可另填 `tail: { km: 0.12, time: '1:24', pace: '11:12', bpm: 175 }`，尾段不参与最快公里评选。总里程和总用时已包含尾段，不要重复计入。不要将含个人账号或运动轨迹的截图放入公开仓库。

Keep 的心率区间会随训练变化。可在单次记录中填写 `heartRateLimits: [135, 154, 166, 171, 179]`，依次为第 2 至第 6 档的起始心率（含边界）。没有该次分区数据时使用 `src/data/running.ts` 的 `defaultLimits` 作为参考。平均心率和各分段使用同一套六色配色，见 `src/components/HeartRate.astro`。

历史 PB 在同一文件的 `bests` 中单独维护，不计入累计里程。破纪录后修改对应项目的成绩、日期和来源。

在 `src/journal/` 新增 Markdown 文件，参照 `origin.md` 填写头部的标题、年月（用引号）、期数、摘要和可选封面。可用 `draft: true` 隐藏未完成的手记，但仓库源码仍然公开。文件名决定网址，不使用 `index`、`log`、`archive`。首页展示最新三篇，归档按年排列。

## 技术栈

- Astro
- TypeScript
- Markdown / MDX 内容管理
- TypeScript 数据文件管理论文、活动、资源和个人资料
- 普通 CSS，无数据库、无后端依赖

## 安装与本地运行

```bash
npm install
npm run dev
```

默认开发地址通常是 `http://localhost:4321`。

常用命令：

```bash
npm run build
npm run preview
npm run check
```

## 修改个人信息

主要修改 `src/data/profile.ts`：

- `nameCn` / `nameEn`
- `currentRole`
- `affiliation`
- `location`
- `email`
- `researchInterests`
- `bioShort` / `bioLong`
- `education`
- `researchExperience`
- `skills`
- `honors`
- `socialLinks`

首页和关于页面使用的个人照片在 `public/images/personal.jpg`，首页个人展示区的背景在 `public/images/Nahida.png`。

## 添加论文

修改 `src/data/publications.ts`，在 `publications` 数组里新增一项：

```ts
{
  id: 'unique-paper-id',
  title: 'Paper title',
  authors: ['Your Name', 'Coauthor'],
  journal: 'Journal Name',
  year: 2026,
  status: 'Published',
  doi: '10.xxxx/xxxxx',
  abstract: 'Abstract text...',
  keywords: ['keyword 1', 'keyword 2'],
  links: {
    pdf: '/files/papers/paper.pdf',
    code: 'https://github.com/your-name/project',
    data: '/files/papers/data-note.md'
  }
}
```

`status` 可选值为 `Published`、`UnderReview`、`InPreparation`。

## 添加笔记

在 `src/content/notes/` 中添加 Markdown 文件：

```md
---
title: 笔记标题
date: 2026-01-01
category: 研究笔记
summary: 简短摘要。
tags:
  - 标签
draft: false
---

正文。
```

## 添加课程资料

整理版课程笔记按下文的同步流程维护。其他资料在 `src/data/archived-resources.json` 中添加 `{ "resource": { ... }, "i18n": { ... } }` 条目；`resource` 保存中文内容，`i18n` 保存英文标题、课程名、简介和标签。资源结构如下，实际 JSON 需使用双引号：

- `fullText`：全文下载入口
- `sections`：分章节、分 Lecture 或 Week 的入口，页面会把链接加在章节名称上

示例：

```ts
{
  id: 'fluid-mechanics-ta-homework',
  title: '流体力学助教作业解答',
  course: '流体力学助教',
  category: '助教课程',
  level: '本科',
  type: 'Homework',
  year: 2025,
  status: 'Complete',
  description: '实际布置作业周次的解答。',
  sections: [
    { label: 'Week 1', title: '第 1 周作业解答', href: '/files/courses/ta/fluid-mechanics-homework/week-01-solution.pdf' }
  ],
  tags: ['助教', '作业解答', '流体力学']
}
```

`status` 可填 `Complete` 或 `Todo`，页面会显示为“更新完成”或“待整理”。

Book 分类保留为全文归档，建议只填写 `fullText`，不放 `sections`。

课程资料建议按“单独课程 / 单独经历”放在各自文件夹中，避免同一类课程混在一个目录里：

```text
public/files/courses/
  math/
    linear-algebra/
      full.pdf
      chap-01.pdf
    advanced-calculus/
  atmos/
    advanced-atmospheric-dynamics/
      full.pdf
      chap-01.pdf
    fluid-mechanics/
  ta/
    fluid-mechanics-homework/
      full.pdf
      week-01-solution.pdf
      week-02-solution.pdf
    atmospheric-dynamics-discussion/
  ml/
    machine-learning/
  writing/
    scientific-writing/
```

资源文件建议放在：

- 课程资料：`public/files/courses/`
- PDF / book：`public/files/books/`
- 论文 PDF：`public/files/papers/`
- 幻灯片：`public/files/slides/`
- 代码：`public/files/code/`
- 简历：`public/files/cv/`
- 图片或补充材料：`public/files/images/`

链接使用 `/files/...` 开头，例如 `/files/courses/atmos/advanced-atmospheric-dynamics/notes/AAD_chapter1.pdf`。

如果某门课程中某些周没有作业，不需要补空文件，也不要在 `sections` 中列出那些 week。

## 放置 PDF、PPT、图片等文件

Astro 会把 `public/` 目录原样复制到站点根目录。比如：

- `public/files/cv/cv.pdf` 会变成 `/files/cv/cv.pdf`
- `public/files/papers/paper.pdf` 会变成 `/files/papers/paper.pdf`
- `public/images/photo.jpg` 会变成 `/images/photo.jpg`

若资料文件仍是临时版本，你可以直接替换为真实文件并保持路径不变。

## 中英文切换预留

`src/data/profile.ts` 中的 `languages` 字段已经预留中英文结构。当前页面以中文为主，中英文版本可按下面方式逐步拆分：

- 为数据文件添加 `titleEn`、`abstractEn`、`bioLongEn`
- 在页面中读取当前语言
- 使用 Astro middleware 或静态路由生成 `/en/` 页面

## 部署建议

静态构建命令：

```bash
npm run build
```

构建产物位于 `dist/`。常见部署方式：

- 云服务器：把 `dist/` 上传到 Nginx / Caddy 的静态站点目录。
- GitHub Pages / Cloudflare Pages / Netlify / Vercel：连接仓库，构建命令填 `npm run build`，输出目录填 `dist`。
- 有个人域名时，把 `astro.config.mjs` 里的 `site` 改为真实域名，例如 `https://example.com`，这样 canonical 和 Open Graph 地址会更准确。

## 同步课程笔记

课程的整理版 PDF 按课程独立存放在 `public/files/courses/atmos/<course>/notes/`，其中 `full.pdf` 为完整版，其余文件保留来源中的章节编号。课程分别为流体力学、大气物理学、大气探测学（本科），以及高等大气动力学、计算流体力学（研究生）。计算流体力学使用 `CFD_chapter0.pdf` 至 `CFD_chapter7.pdf`。

笔记源目录更新后，在项目根目录运行：

```powershell
node scripts/sync-course-notes.mjs 'E:\Codex\笔记生成'
pnpm run build
```

同步脚本仅复制各课程 `整理版笔记` 中的完整版和 `分章节` 目录下的正式 PDF，不复制参考书、历史版本或编译副本。课程简介和中英文章节名称维护在 `scripts/course-notes.json`，同步生成的索引位于 `src/data/course-notes.json`。新增章节时先更新清单，再运行同步命令。

已有高数、助教作业及 Book 资料维护在 `src/data/archived-resources.json`；分类与数据类型维护在 `src/data/resources.ts`。只为真实文件提供下载入口，没有完整版的课程仅展示章节链接。

## 常改文件速查

- 个人资料：`src/data/profile.ts`
- 论文：`src/data/publications.ts`
- 学术活动：`src/data/activities.ts`
- 课程分类与类型：`src/data/resources.ts`
- 课程笔记的简介与章节：`scripts/course-notes.json`
- 其他已归档资料：`src/data/archived-resources.json`
- 笔记正文：`src/content/notes/`
- 全局样式：`src/styles/global.css`
