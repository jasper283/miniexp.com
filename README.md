# Mini记账官网

Mini记账的独立静态官网。首页在 `src/pages/index.astro`，帮助中心用 Starlight 渲染 `src/content/docs/docs/` 下的 Markdown。

## 本地开发

```sh
npm ci
npm run dev
```

运行 `npm run build` 后，静态产物写入 `dist/`。用 `npm run preview` 预览构建产物和全文搜索。

## 内容来源

- 设备截图来自 Minexp 中文版 iOS 模拟器（minexpDev，SCREENSHOT_MOCK=true），图标来自 Mini记账中国区 App Store。
- 隐私政策、使用条款继续指向现有文档站的已发布页面。
- Android 直链和二维码共用 `src/pages/index.astro` 中的 `apk` 地址。当前使用占位地址 `https://example.invalid/minexp.apk`，上线前替换为实际 APK 下载地址并重新构建，二维码在构建时生成。
