# Modpack 整合包

SVL 支持导入本地整合包、在线搜索安装整合包与 Nexus Collection，也能将你当前的实例**导出为清单整合包**分享给朋友。

> **分发规则说明：** 为遵循 Mod 平台分发条款，SVL 导出的整合包**默认不包含 Mod 本体文件**，只保存来源清单与可选的 Mod 配置文件；接收方导入后会自动从对应平台重新下载。

## 支持的格式

| 格式 | 说明 |
| --- | --- |
| **SVL 整合包（`.zip`）** | 含 `modpack.json` 与 `sources.json` 清单，可导出与回导 |
| **CurseForge（`.zip` / `.cfmodpack`）** | 含 `manifest.json` 的 CurseForge 导出包 |
| **`.7z` 整合包** | 支持在本地文件选择器与拖放导入中识别 |
| **Nexus Collection** | 通过下载页搜索或 `nxm://` 回调进入 Collection 安装链路 |

## 导入整合包

![下载页 Modpack 搜索](../tutorials/image/avalonia/modpack.png)

*下载页 Modpack 分类可浏览并搜索在线整合包与 Nexus Collection*

### 方式一：拖放或本地文件导入

1. 将 `.zip`、`.cfmodpack` 或 `.7z` 整合包**直接拖入** SVL 窗口（Android 端可在版本选择页通过选择器导入）。
2. 启动器会自动识别整合包名称、类型、版本、作者与 Mod 数量。
3. 在 **安装到路径** 下拉框选择目标 **Base**（多份同名 Base 会附带完整路径以便区分），填写 **版本实例名称**，点击 **导入**。
4. 在 **任务** 页查看进度；完成后即可在 **版本选择** 中看到全新的隔离实例。

> **失败与重试：** 如果部分条目需要手动下载或来源缺失，任务完成后会提示失败原因并支持查看日志与重试；已经成功安装的 Mod 会自动复用，不会重复下载。

### 方式二：在线搜索安装

1. 前往 **下载 → Modpack**（或在版本选择页点击 **导入整合包** 跳转至此）。
2. 搜索并打开目标整合包详情页，点击 **安装**。
3. 选择目标 **Base** 并输入新版本名称，等待任务队列完成。

## 导出当前实例为整合包

![导出整合包时选择清单、配置与需要的 Mod](../tutorials/image/avalonia/export.png)

进入目标实例的 **版本设置 → 导出**：

| 选项 | 说明 |
| --- | --- |
| **整合包名称 / 版本 / 作者** | 写入导出清单的基本信息 |
| **导出 Mod 清单**（默认开） | 写入 `modpack.json` 与 `sources.json`，列表支持全选 / 反选 |
| **导出 Mod 配置文件**（默认开） | 将 `config/*.json` 及根目录自定义 JSON 打包进 `settings/Mods/` |
| **导出当前 SVL 启动器文件**（默认关） | 生成外层附带启动器的增强包 |
| **保存配置 / 读取配置** | 将当前导出表单保存为 `.svlexport` 文件，方便下次发版复用 |
| **导出当前整合包** | 选择保存位置并生成 `.zip` 整合包 |
| **打开导出目录** | 快速打开最近一次导出的文件所在文件夹 |

> **小提示：** 导出前建议先在设置中登录 **NexusMods**，这样 SVL 可以自动补全部分缺失的 `FileID`，提升朋友导入时的自动下载成功率。

## SVL 整合包内部结构

```text
modpack.json          # 名称、版本、SMAPI 信息与 Mod 列表
sources.json          # 来源平台、Project ID 与 File ID
export-manifest.json  # 导出记录信息
settings/Mods/...     # 可选：Mod 配置文件
icon.png              # 可选：实例图标
```

## 注意事项

- 分享清单包时，接收方需要能访问对应的 NexusMods / CurseForge 等来源平台并遵守其使用条款。
- 若整合包内有无法自动匹配的条目，导入端会在任务详情页标注需手动补充下载。
- 进行大型整合包安装或更新前，请预留充足的磁盘空间并注意备份重要存档。

## 相关文档

- [创建游戏实例](../tutorials/Creating-Instance)
- [版本隔离](./Version-Isolation)
- [下载管理器](./Download-Manager)
- [NexusMods 集成](./NexusMods-Integration)
