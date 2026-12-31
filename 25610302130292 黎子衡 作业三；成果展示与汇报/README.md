# 黎子衡 · 作品集网站

## 版权声明

本站页面结构、视觉设计、文字说明及 `works/poster`、`works/dynamic-poster`、`works/bubble-battle` 中的作品代码和画面，著作权均归作者**黎子衡**所有。未经作者书面许可，任何个人或组织不得以复制、改编、转载、打包分发等方式用于商业用途或冒充本人作品；课程教师与评审在课程范围内浏览、评阅除外。

本站引用的第三方库：
- p5.js v2.3.2（LGPL-2.1，见 https://p5js.org/ ）

## 目录结构

```
index.html                  作品集首页
styles.css                  全站样式
works/poster/               p5.js 静态作品（秩序｜包豪斯几何构成）
works/dynamic-poster/       p5.js 动态作品（秩序｜动态几何构成）
works/bubble-battle/        互动小游戏（泡泡大作战 · 升级版 v2.0）
works/lib/p5.js             本地 p5.js，避免外链失效
```

## 本地预览

直接用浏览器打开 `index.html`，或在当前目录运行：

```
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 发布建议

- 源码仓库设为 **Private**，网页成品用 **Cloudflare Pages** 上传整个 `portfolio` 文件夹发布，获得公开网址。
- 在 GitHub 仓库 → Settings → Collaborators 中添加课程教师为 **Read** 权限，方便评审代码规范。
- 若三个作品已有独立网址，可把 `index.html` 中对应 `<iframe src="...">` 与「新标签页打开」的链接替换为线上地址。
