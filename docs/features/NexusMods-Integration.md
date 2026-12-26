# NexusMods 集成

SVL 支持在应用内安全登录 NexusMods、搜索浏览模组与 Collection、查看 API 请求额度，并通过 `nxm://` 协议承接浏览器一键下载回调。

![设置页入口](../tutorials/image/avalonia/settings.png)

*进入「设置」后，在左侧切换到「下载设置」即可找到 NexusMods 账户与 NXM 协议卡片*

## 登录 NexusMods 账户

1. 打开 **设置 → 下载设置 → NexusMods 账户**。
2. 点击 **登录 Nexus**（凭证失效时会显示 **重新登录 Nexus**）。
3. 在弹出的 **Nexus 登录** 窗口点击 **登录 Nexus Mods**，浏览器将自动打开授权页面。
4. 授权成功后会自动返回并保存登录态；如果本地回调页无法打开，可展开窗口内的 **回调页面打不开？手动完成登录**，粘贴浏览器地址栏中的完整回调地址并点击 **提交回调地址**。
5. 登录后可在设置卡片查看头像、用户名、会员类型与 API 剩余额度，也可随时点击 **验证状态**、**刷新 Token** 或 **退出登录**。

> **安全提醒：** 授权回调地址仅用于当次登录，请勿截取或分享给他人。

## 搜索与下载

![下载页总览](../tutorials/image/avalonia/downloads.png)

![下载页 Mod 搜索](../tutorials/image/avalonia/mods.png)

*当登录凭证过期时，下载页顶部会显示提醒条幅，支持一键去登录或选择隐藏提示*

1. 前往 **下载 → Mod** 或 **Modpack** 搜索资源。
2. 打开详情页选择目标文件版本并点击 **安装**，随后在 **任务** 页查看进度。
3. 若登录失效提示条幅出现，可点击 **去登录** 跳转到设置页，或选择 **本次使用期间不提示** / **不再提示**。

## NXM 协议配置

关联 `nxm://` 协议后，在浏览器打开 NexusMods 页面并点击 **Mod Manager Download** 即可自动唤起 SVL 接收下载任务。

前往 **设置 → 下载设置 → NXM 协议**：

- **启动时尝试注册 NXM 协议**：启动器启动时自动检查并注册协议。
- **重新注册 NXM 协议**：当协议被其他管理器抢占或重装/移动启动器位置后，可手动重新关联。

各平台注册机制：

- **Windows**：写入当前用户注册表（HKCU）`nxm` URL Protocol，无需管理员权限。
- **Linux**：写入 XDG `svl-avalonia-nxm.desktop` 并更新 `mimeapps.list`。
- **macOS**：通过 `.app` 包内声明的 `nxm` URL scheme 向 Launch Services 注册。
- **Android**：系统已内置 `nxm://stardewvalley` 协议路由，支持浏览器授权后直接回传到 SVL。

## API 额度说明

NexusMods 对每小时与每日 API 请求次数有配额限制。你可以在 **设置 → 下载设置 → NexusMods 账户** 查看实时剩余额度。如果遇到限流导致搜索或下载失败，可稍等配额重置，或适当调低下载与检测并发数。

## Free（免费）与 Premium（会员）下载差异

| 账户类型 | 下载体验 |
| --- | --- |
| **Premium 会员** | 可通过 API / NXM 直接高速获取文件并自动下载（仍受 API 配额约束） |
| **Free 免费账户** | 受 Nexus 平台规则限制，部分下载会打开浏览器指引窗；在网页完成 **Slow Download / Manual Download** 后自动回传给 SVL 接管安装 |

## Nexus Collection 安装体验

选中 Collection 任务后，**任务** 页会展示 **整合包 Mod 进度**（每页 8 条，支持翻页）：

- **必需 / 可选** 标识与当前阶段（如 `Phase 1`）。
- 对于需要手动下载或失败的条目，可直接点击 **打开来源** 前往原网页，或点击 **选择文件并安装** 将已下载的压缩包补装进当前实例。
- 对于等待决策的可选 Mod，支持一键 **跳过可选 Mod**。

## 相关文档

- [设置与配置](./Settings)
- [安装 Mod](../tutorials/Installing-Mods)
- [Modpack 整合包](./Modpack-Support)
- [下载管理器](./Download-Manager)
