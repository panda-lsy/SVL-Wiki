# 版本隔离

版本隔离让同一份《星露谷物语》**Base（原版游戏目录）** 下可以并存多套互不干扰的 `Mods` 与 SMAPI 环境，同时避免重复复制庞大的原版资源文件。

![版本选择页：Base 与 Versions 分组](../tutorials/image/avalonia/instances.png)

*在版本选择页中，左侧管理 Base 路径，右侧清晰区分 Base 与各隔离实例*

## 一眼看懂隔离范围

| 内容 | 是否按实例隔离 | 说明 |
| --- | --- | --- |
| **Mods** | **是** | 每个实例独立存放在 `Base/versions/<实例名>/Mods/` |
| **SMAPI 运行时** | **是** | 每个隔离实例可安装不同的 SMAPI 版本 |
| **Android 启动预设** | **是** | 保存在实例目录下的 `svl-pc-display.json`（未修改时继承全局默认） |
| **游戏原版 Content** | 共享 | 通过链接或共用 Base 目录，节省磁盘空间 |
| **游戏存档** | **否（共享）** | 统一使用系统默认存档目录 |
| **启动器全局设置** | 否 | 保存在系统用户数据目录的 `settings.json` |

> **没有「启用隔离」开关：** SVL 在安装 SMAPI 或导入整合包时**默认创建隔离实例**并写入 `versions/` 目录，不需要手动切换隔离开关。

## 目录结构示意

```text
Stardew Valley/                  # Base（原版安装目录）
├── Content/                     # 共享原版资源
├── Stardew Valley.exe / .dll    # 游戏核心文件
└── versions/
    ├── 日常原版增强/
    │   ├── Mods/                # 该实例独立的 Mods
    │   ├── StardewModdingAPI... # 该实例独立的 SMAPI
    │   └── logs/
    └── 大型整合包/
        ├── Mods/
        ├── StardewModdingAPI...
        └── svl-pc-display.json  # Android 端独立启动预设（可选）
```

> 为了避免嵌套错误，在任意隔离实例上导入新整合包时，SVL 会自动识别其所属的 Base 路径，并始终将新实例创建在 `Base/versions/` 下。

## 存档位置说明

同一台设备的 PC 实例共享农场。切换整合包前，先在开发版的 **版本设置 → 存档管理** 中[备份农场](../tutorials/Save-Management)。电脑和手机的存档目录各自独立，换设备时请[手动同步进度](../tutorials/Save-Sync)。

在桌面端，你可以在 **版本设置 → 概览 → 存档文件夹** 一键打开：

| 系统 | 默认存档路径 |
| --- | --- |
| **Windows** | `%AppData%\StardewValley\Saves` |
| **Linux** | `~/.config/StardewValley/Saves` |
| **macOS** | `~/Library/Application Support/StardewValley/Saves` |

> 切换不同 Mod 数量的实例加载同一个存档时，请留意内容型 Mod 差异可能导致的兼容风险，重要存档建议定期备份。

## 删除隔离实例

在 **版本设置 → 概览 → 高级管理** 中点击 **删除当前版本**：

- 仅将当前 `versions/<实例名>` 目录移入系统回收站，**不会删除 Base 游戏本体与系统存档**。
- 如果目录内有文件暂时被占用，SVL 会先将其标记为待清理并在后台或下次启动时自动移入回收站。
- Base 实例本身不能通过此按钮删除；若 Base 上装有 SMAPI，可使用 **卸载 Base SMAPI** 移除加载器并保留 `Mods`。

## 相关文档

- [创建游戏实例](../tutorials/Creating-Instance)
- [游戏实例管理](./Instance-Management)
- [SMAPI 管理](./SMAPI-Management)
- [设置与配置](./Settings)
