# Chen Yang · 个人主页

线上地址：<https://raegar7zzz.github.io/>

用 [Astro](https://astro.build) 生成的静态网站，推送到 `main` 分支后由 GitHub Actions 自动构建并发布到 GitHub Pages。

| 页面 | 地址 | 内容来源 |
|---|---|---|
| About | `/` | `src/data/profile.ts`、`experience.ts`、`news.ts` |
| Research & Projects | `/research/` | `src/data/research.ts`、`projects.ts` |
| Photography | `/photography/` | `src/data/photography.ts` + `src/assets/photography/` |
| CV | `/cv/Chen-Yang-CV.pdf` | `public/cv/Chen-Yang-CV.pdf` |

**日常更新只改 `src/data/` 里的数据文件，不用碰页面和样式。**

---

## 日常维护对照表

| 想做什么 | 改哪里 |
|---|---|
| 改自我介绍、身份、地点 | `src/data/profile.ts` 的 `profile` |
| 加 Google Scholar 或其他链接 | `src/data/profile.ts` 的 `socialLinks` 加一行（文件里有示例） |
| 新增一段经历 | `src/data/experience.ts` 的 `experience` **顶部**加一个对象 |
| 新增教育经历 | 同一文件的 `education` |
| 发一条动态（如论文接收） | `src/data/news.ts` 加一条；列表为空时 News 区块自动隐藏 |
| 新增研究、论文状态变化、加 Paper/Code 按钮 | `src/data/research.ts`（`status`、`links`） |
| 增删改项目 | `src/data/projects.ts` |
| 更新 CV | 用新 PDF 覆盖 `public/cv/Chen-Yang-CV.pdf`（**先确认去掉了手机号**） |
| 改顶栏导航 | `src/data/site.ts` 的 `nav` |
| 改颜色、字号、间距 | `src/styles/global.css` 顶部的 `:root` 变量 |

`profile.about`、经历描述和研究段落里可以写简单的 HTML，比如 `<em>`、`<a class="text-link" href="…">`。

### 加照片 / 新增摄影合集

照片原图很大（单张 15–25 MB），**不要直接放进仓库**。先用脚本压到 2560px，同时去掉 EXIF/GPS：

1. 把原图放进 `../resource/Photography/<文件夹>/`（仓库外，和现在的 NYC、Chicago 等并列）。
2. 新合集要在 `scripts/prepare-photos.mjs` 的 `FOLDERS` 里加一行，例如 `Tokyo: 'tokyo'`。
3. 运行 `npm run photos`，处理后的图片会出现在 `src/assets/photography/<slug>/`。已有的文件会跳过，加 `-- --force` 可以全部重做。
4. 在 `src/data/photography.ts`：
   - 新合集：加一个 `{ slug, title, description, cover, photos }` 对象，标签页和封面卡片会自动生成；
   - 已有合集：在 `photos` 里加文件名来决定位置。**漏写的照片会自动排到合集最后**，不会丢。

单张照片可以设置：

```ts
{ file: 'DSCF1112.jpg', span: 2, caption: 'Midtown at dusk', location: 'New York', year: 2024 }
{ file: 'DSCF0040.jpg', hidden: true }                                   // 留在仓库但不显示
{ file: 'DSCF4333.jpg', originalUrl: 'https://…' }                       // 大图里出现 View original ↗
```

`span: 2` 适合横幅，在桌面端占满两列。两张竖幅最好相邻，才能并排。

### 把 Projects 拆成独立页面

1. 新建 `src/pages/projects.astro`，内容仿照 `research.astro`：`ProfileLayout` + `<ProjectsSection />`；
2. 从 `research.astro` 删掉 `<ProjectsSection />`；
3. 在 `src/data/site.ts` 的 `nav` 加 `{ label: 'Projects', href: '/projects/' }`。

---

## 本地预览与发布

需要 Node 22.23+（版本写在 `.nvmrc` 里）。这台 Mac 上装在 `~/.local/node-v22`，系统自带的 Node 16 跑不了 Astro：

```bash
export PATH="$HOME/.local/node-v22/bin:$PATH"
```

```bash
npm install        # 第一次或依赖变化后
npm run dev        # 本地预览：http://localhost:4321
npm run build      # 类型检查 + 生产构建，输出到 dist/
npm run preview    # 预览 dist/ 里的生产版本
```

发布：提交并推送到 `main`，GitHub Actions（`.github/workflows/deploy.yml`）会自动构建并部署，一两分钟后线上更新。进度在仓库的 **Actions** 页查看。

---

## 目录结构

```text
src/
├── data/            # 所有可编辑内容（见上表）
├── assets/          # avatar.jpg、photography/<合集>/*.jpg（已压缩、无元数据）
├── layouts/         # BaseLayout（顶栏、页脚、页面过渡）、ProfileLayout（左侧名片栏）
├── components/      # SidebarProfile、TimelineList、ResearchCard、ProjectCard、PhotoGallery、Lightbox …
├── lib/photos.ts    # 把 photography.ts 和图片文件对上；文件缺失时构建直接报错
├── scripts/         # gallery.ts：合集切换、灯箱（键盘、滑动、焦点）
├── styles/          # global.css（由原型 styles.css 移植）
└── pages/           # index、research、photography
scripts/prepare-photos.mjs   # 原图 → 2560px 无元数据 JPEG
public/cv/                   # 公开版 CV
```

设计说明：NYU Violet `#57068C`，标题用 Newsreader，正文用 Inter（通过 Fontsource 本地托管）。页面之间用 Astro `ClientRouter` 淡入淡出；系统开启「减少动态效果」时会关闭这些动画。
