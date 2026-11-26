# 阅片搭子桌面版发布

[阅片搭子原网页版](https://www.yuepiandazi.com.cn/)提供普通 X 光教学与辅助复核。Windows 和 macOS 安装包发布在本仓库的 [GitHub Releases](https://github.com/SonnyHC/yuepiandazi-site/releases)。

原首页在「进入阅片工作台」下方显示两个下载按钮。按钮使用固定地址，发布新版本时继续使用相同的附件名，并把对应版本设为 Latest。

| 首页按钮 | 安装包 | 固定下载地址 |
| --- | --- | --- |
| 下载macOS版 | Apple 芯片，DMG | [下载macOS版](https://github.com/SonnyHC/yuepiandazi-site/releases/latest/download/YuepianDazi-macOS-arm64.dmg) |
| 下载windows版 | Windows x64，EXE | [下载windows版](https://github.com/SonnyHC/yuepiandazi-site/releases/latest/download/YuepianDazi-Windows-x64.exe) |

[首页补丁](homepage-downloads.patch)在原工作台入口下加入两个按钮，复用首页现有样式。Vercel 使用固定提交中的补丁，随后执行原项目的构建命令。[版本清单](releases.json)记录已发布的安装包。
