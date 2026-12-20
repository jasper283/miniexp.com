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
- 隐私政策和用户协议分别位于 `/docs/privacy/` 和 `/docs/terms/`，原文来自旧文档站。
- Android 按钮与二维码共用 `https://miniexp.com/download/android`。发布新 APK 后，确认 COS 直链可下载，再更新服务器 `/etc/nginx/snippets/miniexp-android.conf` 的 302 目标，执行 `sudo nginx -t && sudo systemctl reload nginx`。无需重新构建官网。
