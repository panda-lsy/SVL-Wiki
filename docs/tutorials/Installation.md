# 安装指南

本指南帮助你下载并安装跨平台版 SVL（**Avalonia / .NET 10**），覆盖 Windows、Linux 与 macOS。

![SVL 桌面版启动页（新版 Avalonia 界面）](./image/avalonia/main.png)

*图中已选择示例实例「春日农场」。首次启动若显示「暂无实例」，请先点击左侧的「版本选择」添加游戏目录。*

> **版本提示：** 下载时请选择跨平台新架构的 **Pre-release** 版本（如 `v1.2.0.0`「新架构预览版」）。GitHub 的 `Latest` 标签若仍指向旧版 WPF `v1.1.8.6`，请勿将其作为新架构安装包。Gitee 镜像已同步发布对应版本资源。

## 系统要求

| 项目 | 要求 |
| --- | --- |
| 操作系统 | Windows 10/11；Linux x64（建议 XDG 桌面环境）；macOS 14+ |
| 运行环境 | **自包含包**开箱即用；**轻量包**（文件名含 `requires_dotnet10`）需安装对应架构的 [.NET 10 Runtime](https://dotnet.microsoft.com/download/dotnet/10.0) |
| 游戏本体 | 《星露谷物语》（Steam / GOG 等，可由启动器自动探测或手动指定） |
| 磁盘空间 | 启动器本体约数十至上百 MB，另需预留游戏与 Mod 空间 |

## 如何选择包体类型

| 类型 | 文件名特征 | 适用场景 |
| --- | --- | --- |
| **自包含版（推荐）** | **不含** `requires_dotnet10` | 内置 .NET 运行时，开箱即用，不确定时优先选它 |
| **轻量版** | 包含 `requires_dotnet10` | 体积更小，目标电脑需预先安装同架构 .NET 10 Runtime |
| **Release / Debug** | 文件名含 `release` / `debug` | 日常使用选 `release`；排障反馈时可按指引使用 `debug` |

## 推荐下载方式

前往 [官网下载中心](https://svl.qzz.io/download/) 可自动识别系统并筛选对应包体，也可直接访问发布页：

- **GitHub Releases**：[github.com/panda-lsy/SVL-StardewValleyLauncher/releases](https://github.com/panda-lsy/SVL-StardewValleyLauncher/releases)
- **Gitee 镜像（国内加速）**：[gitee.com/mc_shengxia/SVL-StardewValleyLauncher/releases](https://gitee.com/mc_shengxia/SVL-StardewValleyLauncher/releases)

| 平台 | 推荐安装包示例（以 `v1.2.0.0` 为例） | 安装与启动方式 |
| --- | --- | --- |
| **Windows x64** | `SVL_v1.2.0.0_release_Windows_x64.zip` | 解压到任意目录后运行 `SVL.Avalonia.exe` |
| **Linux x64（DEB）** | `svl-launcher_1.2.0.0_amd64.deb` | 执行 `sudo apt install ./svl-launcher_1.2.0.0_amd64.deb`，从应用菜单启动 |
| **Linux x64（免安装）** | `SVL_v1.2.0.0_release_Linux_x64.zip` | 解压后进入目录执行 `sh run-svl.sh` |
| **macOS（Apple Silicon）** | `SVL_v1.2.0.0_release_macOS_arm64.dmg` | 打开 DMG，将应用拖入 `Applications` 文件夹 |
| **macOS（Intel）** | `SVL_v1.2.0.0_release_macOS_x64.dmg` | 打开 DMG，将应用拖入 `Applications` 文件夹 |

> **macOS 提示：** 当前预览版安装包尚未经过 Apple 公证（使用临时 ad-hoc 签名），首次打开若被系统拦截，请在「系统设置 → 隐私与安全性」中点击允许打开。Apple Silicon 设备运行 Intel 版 SteamCMD 时需安装 Rosetta 2。

## 分平台安装步骤

### Windows

1. 下载 `SVL_v*_release_Windows_x64.zip`。
2. 完整解压到一个固定目录（建议避免放在系统受保护目录）。
3. 双击运行 `SVL.Avalonia.exe`，按需为其创建桌面或开始菜单快捷方式。

### Linux

**方式一：DEB 安装包（Ubuntu / Debian 等推荐）**

```bash
sudo apt install ./svl-launcher_1.2.0.0_amd64.deb
```

**方式二：免安装 ZIP**

```bash
unzip SVL_v1.2.0.0_release_Linux_x64.zip -d svl
cd svl
sh run-svl.sh
```

`run-svl.sh` 会自动处理可执行权限并转发命令行参数。

### macOS

1. 打开与芯片架构对应的 `.dmg` 文件。
2. 将 `Stardew Valley Launcher.app` 拖入 `Applications`。
3. 从启动台或应用程序目录启动（首次启动需按系统提示允许运行）。

## 校验文件完整性（可选）

发布页提供 `SHA256SUMS.txt`，下载后可比对哈希确认文件未被损坏或篡改：

```bash
# Linux / macOS
sha256sum -c SHA256SUMS.txt
```

```powershell
# Windows PowerShell
Get-FileHash .\SVL_v1.2.0.0_release_Windows_x64.zip -Algorithm SHA256
```

## 数据目录与旧版迁移

SVL 跨平台版将配置、实例列表与日志存放在系统标准用户数据目录中：

| 系统 | 默认路径 |
| --- | --- |
| Windows | `%LOCALAPPDATA%\SVL\Avalonia\` |
| Linux | `~/.local/share/SVL/Avalonia/`（遵循 `XDG_DATA_HOME`） |
| macOS | `~/Library/Application Support/SVL/Avalonia/` |

首次启动时会自动尝试迁移旧版配置与实例记录；原有文件会保留，游戏本体与 Mod 不会被移动。

## NXM 协议关联

关联 `nxm://` 协议后，可在浏览器打开 NexusMods 页面时直接唤起 SVL 下载 Mod：

1. 启动器默认会在启动时尝试静默注册 NXM 协议。
2. 如需手动重新关联，请前往 **设置 → 下载设置 → NXM 协议**，点击 **重新注册 NXM 协议**。

<p align="center">
  <a href="nxm://test/link">
    <img src="https://img.shields.io/badge/测试_NXM_协议-Click_Here-315f42?style=for-the-badge" alt="测试 NXM 协议">
  </a>
</p>

*点击测试链接仅用于检查浏览器是否能正确唤起 SVL，不会下载任何文件。*

## 常见问题

### 轻量包无法启动或提示缺少运行时

请安装与系统及包体架构一致的 [.NET 10 Runtime](https://dotnet.microsoft.com/download/dotnet/10.0)，或直接改用文件名不含 `requires_dotnet10` 的自包含包。

### 如何更新到新版本？

SVL 会按当前包体类型检查对应更新（Windows 支持应用内替换，macOS 与 Linux 目前需前往发布页手动下载安装）。注意：轻量包与自包含包不能互相直接覆盖更新。

### 如何关闭匿名活跃统计？

默认每天最多上报一次匿名安装标识与版本号（不包含用户名或游戏路径）。如需关闭，可在启动 SVL 前设置环境变量 `SVL_DISABLE_ANON_TELEMETRY=1`。详见 [设置与配置](../features/Settings#匿名活跃统计)。

## 下一步

- [初次使用](./Getting-Started)
- [创建游戏实例](./Creating-Instance)
- [安装 Mod](./Installing-Mods)
