# JustTech WebPages

统一托管 JustTech 旗下应用与游戏的静态落地页、隐私政策（Privacy Policy）与帮助支持（Support）页面。

- **零构建依赖**：纯静态 HTML + CSS + 极简第一方脚本，无第三方 JS、无追踪脚本。
- **单 URL 双语直出**：每个页面在 HTML 源码内静态包含完整中文与英文正文，按 `?lang=zh|en` → 本地偏好 → 浏览器语言自动显示，支持无刷新切换；同时兼容无 JS 爬虫与商店审核机器人直接读取完整正文。
- **独立产品主题**：`shared/base.css` 提供统一排版与深浅色模式基线，各产品仅通过 `<app>/theme.css` 覆写配色变量。

## 目录结构

```text
JustTech-WebPages/
├── _headers                 # Cloudflare Pages / Workers 静态安全响应头
├── app-ads.txt              # AdMob 全账号共用验证文件（同时挂载于 jinox.cc/app-ads.txt）
├── shared/
│   ├── base.css             # 公共排版、响应与深浅色样式基线
│   └── i18n.js              # 单 URL 中英切换与自动语言侦测
├── burrowdoku/
│   ├── theme.css            # Burrowdoku 暖森奶酪主题变量
│   ├── assets/icon.png      # Burrowdoku App 图标
│   ├── privacy/index.html   # 隐私政策（中英同页，含 AdMob / UMP / ATT）
│   └── support/index.html   # 帮助与支持（中英同页）
└── justhealth/
    ├── theme.css            # JustHealth 柔和鼠尾草主题变量
    ├── assets/icon.png      # JustHealth App 图标
    ├── privacy/index.html   # 隐私政策（中英同页，含本地优先 / Pro 订阅 / PostHog）
    ├── terms/index.html     # 使用条款（中英同页，含 Pro 订阅自动续费与买断规则）
    └── support/index.html   # 帮助与反馈支持（中英同页）
```

## 商店链接参考（部署至 `https://justtech.jinox.cc` 与 `https://jinox.cc/app-ads.txt`）

| 平台 | 用途 | 推荐链接 |
| :--- | :--- | :--- |
| Google Play | 隐私政策（自动匹配系统语言） | `https://justtech.jinox.cc/burrowdoku/privacy/` |
| Google Play / App Store | 开发者支持网站 | `https://justtech.jinox.cc/burrowdoku/support/` |
| App Store（简体中文） | 隐私政策 / 支持 | `https://justtech.jinox.cc/burrowdoku/privacy/?lang=zh` / `.../support/?lang=zh` |
| App Store（English） | Privacy Policy / Support | `https://justtech.jinox.cc/burrowdoku/privacy/?lang=en` / `.../support/?lang=en` |
| Google AdMob | 广告验证文件（全项目共用） | `https://jinox.cc/app-ads.txt`（及 `https://justtech.jinox.cc/app-ads.txt`） |
| JustHealth 隐私政策 | App Store / Google Play / 应用内 | `https://justtech.jinox.cc/justhealth/privacy/`（`?lang=zh` / `?lang=en`） |
| JustHealth 使用条款 | App Store / Google Play / 应用内 | `https://justtech.jinox.cc/justhealth/terms/`（`?lang=zh` / `?lang=en`） |
| JustHealth 帮助与支持 | App Store / Google Play / 应用内 | `https://justtech.jinox.cc/justhealth/support/`（`?lang=zh` / `?lang=en`） |

## 新增下一个产品

1. 新建 `<app-slug>/` 目录，放入 `theme.css`、`assets/icon.png`、`privacy/index.html`、`support/index.html`。
2. 本地预览：`python3 -m http.server 8000`
3. 推送至 `main` 分支，由 Cloudflare Pages / Workers 自动部署。
