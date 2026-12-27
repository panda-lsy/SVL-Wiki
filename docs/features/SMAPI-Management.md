# SMAPI 管理

**SMAPI（Stardew Modding API）** 是《星露谷物语》的 Mod 加载器，绝大多数 Mod 都需要通过 SMAPI 启动游戏。SVL 帮你一站式下载、安装、创建隔离实例与切换版本。

## 安装入口

![下载页 SMAPI 分类](../tutorials/image/avalonia/smapi.png)

*在下载页 SMAPI 分类中可浏览 GitHub、NexusMods 与 CurseForge 三个来源*

| 入口 | 操作方式 |
| --- | --- |
| **下载页（推荐）** | 前往 **下载 → SMAPI** 打开详情页，点击 **安装**，选择 Base 并命名新实例 |
| **拖放安装** | 将官方 SMAPI `.zip` 压缩包直接拖入启动器窗口 |
| **版本设置** | 打开实例 **版本设置 → 自动安装**，点击 **安装 / 更改 SMAPI** |

> 若当前 Base 目录已安装 SMAPI 但仍以原版模式启动，自动安装页会出现黄色提示条，点击 **切换到 SMAPI** 即可启用 Mod 管理。

## 安装来源对比

![SMAPI 详情页](../tutorials/image/avalonia/smapi-detail.png)

*SMAPI 详情页支持查看版本列表、直接安装或另存为压缩包*

| 来源 | 特点 |
| --- | --- |
| **GitHub** | 版本最全、通常无需登录，推荐首选 |
| **CurseForge** | 备选来源，无需单独登录；若受网络拦截可切回 GitHub |
| **NexusMods** | 需登录账户；免费账户可能需在浏览器点慢速下载回传 |
| **本地 ZIP** | 离线可用，拖放至窗口即可 |

## Base 与隔离实例的区别

| 目标类型 | 安装行为 |
| --- | --- |
| **Base（原版目录）** | 默认在 `Base/versions/<实例名>/` 下**新建**独立的 SMAPI 隔离实例 |
| **已有隔离实例** | 直接**更新当前实例**的 SMAPI 运行时，并保留原有 `Mods` |

## 更换或更新 SMAPI

![自动安装页中的安装与更改 SMAPI 入口](../tutorials/image/avalonia/auto-install.png)

1. 打开对应实例的 **版本设置 → 自动安装**。
2. 点击 **安装 / 更改 SMAPI**。
3. 在弹出的版本选择窗中挑选下载源（GitHub / CurseForge）与目标版本号，点击 **确认安装**。
4. 若是新建隔离实例，请输入合法的实例名称（不能包含非法字符、emoji 或与现有实例重名）。
5. 等待下载与安装完成，完成后卡片会更新为新的 SMAPI 版本号。

## 卸载与删除

- **删除隔离实例**：在 **版本设置 → 概览** 点击 **删除当前版本**（将整个隔离目录移入回收站，保留 Base）。
- **卸载 Base SMAPI**：在 Base 实例的 **概览** 点击 **卸载 Base SMAPI**（仅移除 SMAPI 可执行文件，保留你的 `Mods`）。

## 常见问题排查

| 现象 | 排查建议 |
| --- | --- |
| 游戏目录校验失败 | 确认所选目录是完整的《星露谷物语》Base 安装目录 |
| 获取版本列表失败 | 在版本选择器切换为 GitHub 源，或在 **设置 → 下载设置** 启用代理 |
| 启动后没有加载 Mod | 确认启动页选中的是 **SMAPI 实例** 而非原版，且 Mod 放在该实例的 `Mods` 目录下 |
| 链接或权限错误 | Linux / macOS 下请确认目标文件系统支持符号链接及当前用户具备写入权限 |

## 相关文档

- [创建游戏实例](../tutorials/Creating-Instance)
- [版本隔离](./Version-Isolation)
- [Mod 管理](./Mod-Management)
