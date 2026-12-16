# Android 开发预览

> Android 版正在开发与真机测试，尚未正式发布。本文依据 SVL.Android 项目开发说明（2026-12-16），不是正式安装教程。

## 两种运行路径

| 模式 | 当前状态 | 说明 |
| --- | --- | --- |
| Steam PC 原版 | 已验证 | ARM64 真机验证 1.6.15.24356 启动、音频、存读档 |
| Steam PC + SMAPI | 测试中 | 4.5.2 独立测试实例已启动；手机导入 ZIP 到首次启动待验收 |
| 系统安装的 Android 原版 | 已实现 | 打开系统已安装的正版游戏 |
| 原生 Android + SMAPI | 尚未开放 | 仅准备运行文件和暂存 Mod |

两种运行路径的 SMAPI 和 Mod 不可混用。PC SMAPI 实例依赖 Steam Base 的 Content，请保留 Base。不同实例不保证隔离存档与日志。SVL 不分发游戏、存档或 SMAPI 安装包。

## 开发进展

键位支持按键与摇杆方案、拖动、改键、JSON 导入导出。Android 使用 SteamKit2 下载；桌面仍使用 SteamCMD。网络检测通过不代表 Steam 授权或下载成功。

## 问题反馈

请注明机型、Android 版本、启动器构建版本、失败阶段。不要提供账号、密码、二维码、会话数据或存档。预览签名与正式包名的兼容性需核对，不要为了测试卸载或清除已有数据。

- [Android 开发专题](https://svl.qzz.io/android/)
- [提交问题](https://github.com/panda-lsy/SVL-StardewValleyLauncher/issues)
- [桌面版下载](https://svl.qzz.io/download/)

正式 APK 尚未发布，发布前仍需签名、第三方许可与兼容性审核。
