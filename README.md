# 阅片搭子发布页

面向用户的独立静态官网，正式地址为 https://www.yuepiandazi.com.cn/ 。网页版入口指向 https://yingxiang-agent-lab.robusttetra9.chatgpt.site/workbench 。

本地预览可在仓库根目录运行 `python3 -m http.server 8000`，然后访问 http://localhost:8000 。Vercel 选择 Other，本项目无依赖、无构建命令，输出目录为仓库根目录。

## 桌面版本

编辑根目录的 `releases.json` 即可更新 Windows 和 macOS 的下载。空数组显示“待发布”。一个平台支持多个下载项，例如不同芯片架构。只填入已上传、已核实可公开访问的 HTTPS 安装包地址。字段 `version` 保存公共版本号，缺少统一版本号时可保留 null。

## 图像

胸部、膝关节和骨盆的三张平片均为 Mikael Häggström 通过 Wikimedia Commons 发布的 CC0 影像，页面展示对应原图的来源。两张界面截图取自本地运行的阅片搭子桌面工作台与网页放大预览，展示同一张公开胸片。
