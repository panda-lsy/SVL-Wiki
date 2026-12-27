<p align="center">
  <img src="./images/icon.png" alt="SVL Logo" width="112" height="112">
</p>

<h1 align="center">SVL Wiki</h1>

<p align="center">
  <b>Stardew Valley Launcher · 星露谷物语跨平台启动器使用手册</b>
</p>

<p align="center">
  <a href="https://svl.qzz.io/">官方网站</a> ·
  <a href="https://svl.qzz.io/download/">下载中心</a> ·
  <a href="./docs/android/Overview">Android 预览</a> ·
  <a href="https://github.com/panda-lsy/SVL-StardewValleyLauncher/issues">问题反馈</a>
</p>

---

## 关于 SVL

**SVL（Stardew Valley Launcher）** 是一款开源的《星露谷物语》启动器与 Mod 管理器。桌面端基于 **Avalonia UI + .NET 10** 构建，支持 **Windows、macOS 与 Linux**；帮助你轻松管理多套游戏实例、一键安装 SMAPI 与 Mod、对接 NexusMods / CurseForge，以及导入导出整合包。

![SVL 桌面版启动页（新版 Avalonia 界面）](./docs/tutorials/image/avalonia/main.png)

*桌面版启动页 · Windows，浅色主题。下文的桌面截图使用新版界面和示例数据，「春日农场」是演示用的 SMAPI 实例。*

> **Android 开发预览提示：** Android 版目前处于开发与真机测试阶段，**尚未正式发布**。已实现横屏启动器、按版本独立的启动设置、FCL 风格虚拟键盘与鼠标键、游戏内 FPS / 分辨率悬浮菜单及手柄兼容，详情请参阅 [Android 开发状态与使用指引](./docs/android/Overview)。

![SVL Android 横屏启动器开发预览](./docs/android/image/launcher-home.png)

*Android 开发预览横屏启动器（实机截图）*

## 把农场带到另一台设备

桌面开发版和 Android 开发预览已加入存档管理。手机请选择 SVL 的 Steam PC 实例。两台设备需要分别安装相同的 Mod 组合。

- [备份和恢复农场](./docs/tutorials/Save-Management) · 设置自动备份、导出 ZIP、回到前一天或撤销误覆盖。
- [电脑与手机同步存档](./docs/tutorials/Save-Sync) · 扫码、输入配对码、记住设备，以及两端进度不一致时如何选择。

## 核心功能

| 功能 | 说明 |
| --- | --- |
| **多实例启动** | 自动探测或手动添加游戏目录，在原版、SMAPI 与不同整合包之间一键切换 |
| **版本隔离** | 每个实例拥有独立的 `versions/<实例名>/Mods` 目录，共用同一份原版 `Content` 与系统存档 |
| **Mod 管理** | 启用 / 禁用、高级语法搜索、自定义标签、更新检测、冲突提示、汉化检测与备份恢复 |
| **NexusMods & CurseForge** | 搜索浏览、OAuth 登录、API 额度查看、`nxm://` 协议回调与浏览器下载回退 |
| **整合包支持** | 导入与导出 SVL 清单包、兼容 CurseForge（`.zip` / `.cfmodpack`）与 Nexus Collection |
| **下载与任务队列** | 多任务并发、多线程分片下载、缓存复用、代理配置与中断重试 |
| **主题与个性化** | 浅色 / 深色 / 跟随系统、7 套配色方案、自定义强调色、透明背景与星露谷风格指针 |
| **Android 预览特性** | 渲染分辨率缩放（50%–100%）、高刷/垂直同步控制、Sodium 风格 FPS 浮窗、FCL 虚拟键盘与手柄兼容 |

## 阅读推荐路线

### 新手玩家

1. [安装指南](./docs/tutorials/Installation) — 下载并安装 Windows / macOS / Linux 版本
2. [初次使用](./docs/tutorials/Getting-Started) — 添加游戏目录、创建首个 SMAPI 实例并启动游戏
3. [创建游戏实例](./docs/tutorials/Creating-Instance) — 从 SMAPI、整合包或本地压缩包新建隔离实例
4. [安装 Mod](./docs/tutorials/Installing-Mods) — 搜索下载、拖放安装与本地导入 Mod

### Mod 与整合包玩家

- [Mod 管理](./docs/features/Mod-Management) — 高级搜索语法、标签分类、冲突检测、汉化更新与备份恢复
- [NexusMods 集成](./docs/features/NexusMods-Integration) — OAuth 登录、`nxm://` 协议配置与免费/会员下载说明
- [Modpack 整合包](./docs/features/Modpack-Support) — 导入第三方整合包与导出清单包
- [版本隔离](./docs/features/Version-Isolation) — 弄清 Mod、SMAPI、资源文件与存档的隔离边界
- [下载管理器](./docs/features/Download-Manager) — 查看分片进度、Collection 安装进度与失败排障建议

### Android 尝鲜与测试

- [Android 开发状态与使用指引](./docs/android/Overview) — 两条运行路径、存档同步、大型整合包实测、启动设置与手柄兼容

### 开发者与社区贡献

- [项目结构](./docs/development/Project-Structure) · [技术栈](./docs/development/Tech-Stack) · [构建指南](./docs/development/Building)
- [对 Wiki 进行贡献](./docs/community/Contributing) · [社区资源本地化](./docs/community/Localization-Contributing)

## 系统要求

| 项目 | 桌面版要求 |
| --- | --- |
| 操作系统 | Windows 10/11、Linux x64（建议 XDG 桌面环境）、macOS 14+ |
| 运行时 | 自包含包无需本机安装 .NET；轻量包（含 `requires_dotnet10`）需对应架构的 [.NET 10 Runtime](https://dotnet.microsoft.com/download/dotnet/10.0) |
| 从源码构建 | [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) |
| 游戏本体 | 正版《星露谷物语》（Steam / GOG 等） |

## 常用链接

- **官方网站**：[svl.qzz.io](https://svl.qzz.io/)
- **下载中心**：[svl.qzz.io/download](https://svl.qzz.io/download/)
- **源代码仓库**：[GitHub](https://github.com/panda-lsy/SVL-StardewValleyLauncher) · [Gitee 镜像](https://gitee.com/mc_shengxia/SVL-StardewValleyLauncher)
- **问题反馈**：[GitHub Issues](https://github.com/panda-lsy/SVL-StardewValleyLauncher/issues)
- **赞助支持**：[爱发电](https://ifdian.net/a/mcshengxia)
- **开源许可**：[Apache License 2.0](https://github.com/panda-lsy/SVL-StardewValleyLauncher/blob/main/LICENSE)

---

<p align="center">
  <i>如果这个项目对你有帮助，欢迎在 GitHub 点个 Star 支持一下！</i>
</p>
