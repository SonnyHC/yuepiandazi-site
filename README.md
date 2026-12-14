# 阅片搭子官网与桌面版发布

这里保存原官网的 Next.js 源码，包含首页、工作台和服务端 API。网页同步自 [SonnyHC/yingxiang-agent](https://github.com/SonnyHC/yingxiang-agent) 的提交 [`699b633`](https://github.com/SonnyHC/yingxiang-agent/commit/699b6336d5facf8f9b629bc1d1f5b58f8a909ebf)，使用应用仓库的 `scripts/export-next-site.py` 生成。桌面端代码保留在应用仓库。

使用 Node.js 22.13 或以上版本，运行 `npm ci` 和 `npm run build`，再运行 `npm start`。开发时运行 `npm run dev`。访客可直接进入工作台，点击发送即上传当前资料并开始分析。模型配置由服务端环境变量提供。生产发布使用本仓库的 Git 提交快照，在原 Vercel 项目 `yingxiang-agent-main` 构建，域名为 `www.yuepiandazi.com.cn` 和 `yuepiandazi.com.cn`。原项目的 Git 自动部署源另有配置，推送本仓库后需单独部署并核对线上版本。

## 0.1.6 病例资料与医师草稿

在工作台点「病例资料」填写症状与病史、核对检查信息和逐张体位。旁边的「写草稿」可记录单图所见和整组综合稿。还没有影像时，点「写草稿」可按提示选片，导入成功后直接打开首张草稿。手机可拖动分隔条调整影像与编辑区的高度。

点击「完成」返回对话。可输入想要重点查看的问题，或直接点「分析全片」。圈选问题与全片问题分别保留。发送前点病史或草稿文字可修改，右侧按钮可取消或恢复随发。「待核对」的稿件会暂停随发，核对后可继续使用。AI 先独立读片，再与附带的原稿对照。

换片可用「替换此图」。删片和换片后的 10 秒内可撤销，发送新资料或变更影像会结束撤销。综合稿保留在当前病例，影像变更后需核对再使用。报告可导出 PDF 或完整 TXT，离开工作台后本次草稿不再保留。

## 桌面版下载

[阅片搭子原网页版](https://www.yuepiandazi.com.cn/)提供普通 X 光教学与辅助复核。Windows 和 macOS 安装包发布在本仓库的 [GitHub Releases](https://github.com/SonnyHC/yuepiandazi-site/releases)。

首页在「进入阅片工作台」下方提供两个下载按钮，直接指向本次发布的安装包。发布时同步更新首页、首页补丁和版本清单，并在 GitHub Releases 中将该版设为 Latest，供已收藏通用下载地址的用户使用。

| 首页按钮 | 安装包 | 0.1.6 下载地址 |
| --- | --- | --- |
| 下载macOS版 | Apple 芯片，DMG | [下载macOS版](https://github.com/SonnyHC/yuepiandazi-site/releases/download/desktop-v0.1.6/YuepianDazi-macOS-arm64.dmg) |
| 下载windows版 | Windows x64，EXE | [下载windows版](https://github.com/SonnyHC/yuepiandazi-site/releases/download/desktop-v0.1.6/YuepianDazi-Windows-x64.exe) |

[首页补丁](homepage-downloads.patch)在原工作台入口下加入两个按钮，复用首页现有样式。源码已包含这两个按钮，构建时无需另行下载补丁。[版本清单](releases.json)记录已发布的安装包。
