# Mini记账官网｜日常记账、预算管理与收支统计

[Mini记账](https://miniexp.com/) 是一款支持 iPhone、iPad 和 Android 的个人记账 App。你可以记录每天的收入、支出和转账，按月查看钱花在哪里，还能管理银行卡、现金和信用卡，跟踪净资产变化。

[App Store 下载](https://apps.apple.com/cn/app/id6740423258) · [Android APK 下载](https://miniexp.com/download/android) · [用户指南](https://miniexp.com/docs/) · [常见问题](https://miniexp.com/docs/faq/)

## 用 Mini记账管理日常收支

| 想做什么 | 可以这样记 |
| --- | --- |
| [开始记第一笔账](https://miniexp.com/docs/getting-started/) | 从一笔午餐费开始，选餐饮类别和实际付款账户，记完后核对余额。 |
| [记录固定开销](https://miniexp.com/docs/record/) | 为每月房租或订阅费设置周期记账，指定金额和重复日期。 |
| [单独统计旅行花费](https://miniexp.com/docs/books/) | 新建旅行账本，把交通、住宿和餐饮记在一起，旅行结束后归档。 |
| [设置每月预算](https://miniexp.com/docs/budget/) | 设定生活费总预算，查看本月剩余额度和每日可花金额。 |
| [管理信用卡和借贷](https://miniexp.com/docs/assets/) | 区分刷卡消费和信用卡还款，查看未还欠款、借出余额和净资产趋势。 |
| [分析每月消费](https://miniexp.com/docs/statistics/) | 从收支趋势图找到花费较高的月份，再按分类查看占比和账单明细。 |

多账本、二级分类和预算结转等功能需要[会员权益](https://miniexp.com/docs/account/)。

## 如何从其他记账 App 迁移账单？

先从原来的记账软件导出账单，再进入 Mini记账的「我的」→「导入账单」，选择文件、来源和目标账本。如果没有对应的来源，可以下载 Excel 模板整理数据。确认导入前，先核对收支笔数、分类和账户。

查看[账单导入与 CSV 导出指南](https://miniexp.com/docs/import/)，了解如何处理错误行、撤销重复导入或导出历史记录。

## 换手机后如何同步账单？

在旧设备上打开「我的」→「同步数据」，确认没有待同步的记录。然后在新设备上登录同一个 Mini记账账号，切换到原来的账本，核对最近几笔账单和账户余额。详见[换机与多设备同步指南](https://miniexp.com/docs/account/)。

## 官网项目

本仓库包含 Mini记账官网和帮助中心的源码。官网使用 Astro 构建，首页在 [src/pages/index.astro](src/pages/index.astro)，帮助中心使用 Starlight 渲染 [Markdown 文档](src/content/docs/docs/)。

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
