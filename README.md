# 颜如霜 · 个人学术网站

中英双语（`/zh/`、`/en/`）的个人学术主页：简历、论文列表、随笔。
技术栈：Astro 7（静态输出）+ 原生 CSS，无前端框架、无数据库；构建产物直接部署到 GitHub Pages。

- 线上地址（部署后）：https://rushuangyan.github.io
- 仓库：https://github.com/rushuangYan/rushuangYan.github.io

## 目录结构

```
src/
  data/profile.ts        个人简介、经历、基金与荣誉（改这里即可，页面自动更新）
  data/publications.ts   论文列表（DOI 已用 Crossref 核对）
  data/i18n.ts           界面文案（中/英）
  content/blog/zh/*.md   中文文章
  content/blog/en/*.md   英文文章（与中文同名，成对出现）
  pages/[lang]/…         各语言页面，由 [lang] 参数生成 zh / en 两套
  layouts/Base.astro     页面骨架（标题、canonical、hreflang、主题切换）
  components/…           页头、页脚、论文条目
  styles/global.css      全部样式（含深色模式与打印样式）
.github/workflows/deploy.yml  推 main 自动构建并发布到 Pages
```

## 更新内容

### 1. 新增一篇随笔

在 `src/content/blog/zh/` 新建 `my-post.md`，`src/content/blog/en/` 新建同名 `my-post.md`。文件名即 URL：`/zh/blog/my-post/`、`/en/blog/my-post/`。

```markdown
---
title: 标题
description: 一句话摘要，会出现在列表页和 RSS
date: 2026-11-29
tags: [随笔]
---

正文用 Markdown 写。
```

### 2. 更新简历

改 `src/data/profile.ts`：`bio`（个人简介段落）、`positions`、`education`、`grants`、`interests`。中英文都要填，缺一边会显示空白。

### 3. 新增论文

在 `src/data/publications.ts` 的数组里加一条。**先核对 DOI**（Crossref：`https://api.crossref.org/works?query.bibliographic=标题`），再填 `journal / volume / issue / pages / doi`。`highlight` 是加粗的姓名，`coFirst` 是共同一作，`license` 决定能否公开托管 PDF。

## 本地预览

本项目使用 `pnpm`（lockfile 已提交）。Node 版本 ≥ 20。

```bash
pnpm install
pnpm dev        # http://127.0.0.1:4321
pnpm build      # 产出 dist/
```

macOS 注意：DSH 内置的 Node 带代码签名，无法加载 rolldown/sharp 的原生模块。本目录里放了一份便携 Node 在 `.tools/node`（已被 `.gitignore` 忽略），需要时：

```bash
export PATH=$PWD/.tools/node/bin:$PATH
export ASTRO_TELEMETRY_DISABLED=1
```

## 部署

推到 `main` 后 GitHub Actions 自动构建，Pages 需要设置为 **Source: GitHub Actions**（已通过 API 开通）。

本机直连 github.com 不通，需要走本机代理（Clash / Mihomo 默认 7890 端口）。仓库根目录的 `scripts/env.sh` 就是这三行环境变量：

```bash
source scripts/env.sh
# 即 export https_proxy=http://127.0.0.1:7890
#    export http_proxy=http://127.0.0.1:7890
#    export all_proxy=socks5://127.0.0.1:7890
```

git 的全局配置里也写了 `http.proxy = http://127.0.0.1:7890`，所以**代理软件关掉时 push 会失败**；长期不用代理可执行：

```bash
git config --global --unset http.proxy
git config --global --unset https.proxy
```

## 隐私约定

- 公开页面只放同济邮箱 `yanrushuang@tongji.edu.cn`，不放手机号与住址。
- 简历 PDF / Word 原文不入库（`.gitignore` 已排除）。
- 论文只放 DOI 与期刊链接；`license` 为 `null` 的（Nature Cell Biology 2022）不放出版社 PDF。
- 若要放 OA PDF，放在 `public/papers/` 下，并在 `publications.ts` 加 `pdf` 字段。

## 待补充

- 简历原文中「2028-07 至今」是未来的工作单位，按作者要求暂不写入；确定后加到 `positions`。
- 可补 Google Scholar / ORCID 链接（目前未提供，未编造）。
