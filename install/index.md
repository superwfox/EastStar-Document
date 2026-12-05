---
layout: doc
title: 安装 EastStar
description: EastStar 客户端安装指南
outline: [2, 3]
banner: /images/banner.png
metalBadge: true
---

:::warning 注意
此文档使用能工智人技术生成，如果你发现了错误，可以[点我反馈](https://github.com/superwfox/EastStar-Document/issues/new)。
:::

# 请确保您已经安装 泰坦陨落2；

> EastStar可以让你同时游玩 官服、EastStar、NorthStar还有NorthStarCN，无需隔离环境。

::::: steps

## 下载客户端

点击 [下载页面](https://cnb.cool/EastStarCNB/EastStar/-/releases/latest/download/EastStar.release.zip) 获取最新版本的 EastStar 客户端。

> 备选方案 ： 可以前往[QQ群文件](https://qm.qq.com/q/bg0fiK1Yl2)下载整合包。

## 安装客户端

:::: details 通过 Steam 或 EA App 找到 Titanfall 2 的安装目录。

::: switch

@tab Steam

1. 在 Steam 的「库」中右键点击 **Titanfall 2**。
2. 选择 **管理 → 浏览本地文件**，打开游戏根目录。

@tab EA App

1. 在 EA App 的「游戏库」中找到 **Titanfall 2**，点击游戏卡片右上角的 **⋯**。
2. 选择 **查看属性（View Properties）**，点击 **打开文件夹（Open Folder）**。

:::
::::

将解压后的 2个文件夹（`EastStar`、`bin`） 放到 **游戏根目录**。

> 如果您之前安装过其他的启动器，感觉文件夹里乱七八糟，可以先使用解压目录里的 `sweep.bat`，再将解压内容放到游戏根目录。
:::details sweep.bat 功能说明：
`sweep.bat` 会核对游戏根目录的文件，确保只留下核心游戏文件，你可以查看输出结果；
输入 `Y`，多余文件会被移到游戏目录旁的 `EastStar-Sweep-*` ，可按原路径移回。旧 `R2Northstar` 里的 Mod 和插件会保留，
脚本也会列出名称和安装新版后的迁移命令。
:::

完成安装后目录应该如下所示：

```text
Titanfall 2/
├── Titanfall2.exe
├── bin/x64_retail/wsock32.dll
├── EastStar/
│   ├── EastStar Client.exe
│   ├── NorthstarLauncher.exe
│   ├── EastStarDedicatedServerStart.bat
│   ├── EastStarDedicatedServerStart.ps1
│   ├── EastStarDedicatedServerStart.cs
│   ├── prepare-dedicated.ps1
│   ├── sweep.bat
│   ├── sweep.ps1
│   ├── bin/x64_dedi/
│   └── R2Northstar/
│       ├── Northstar.dll
│       ├── LEGAL.txt
│       ├── mods/
│       └── plugins/
└── ···
```
:::tip 如图所示
![alt text](image-1.png)
:::

:::::


### 双击金色图标的 `EastStar Client.exe` 启动 EastStar。

> 您也可以右键点击它，选择 **发送到 → 桌面快捷方式**，或者固定到任务栏，方便使用。

:::success
 安装完成！ 

 [【了解如何开服？】](../server/)
:::


了解其他操作：
---


### 1. 通过 EA App / Steam 启动或接受邀请

如果您希望从 EA App 或 Steam 直接启动 EastStar，或在游戏关闭时让 EA 的游戏邀请启动 EastStar
> 请先确认已将新版 LTS ZIP 中的 `bin` 合并到游戏根目录。所需的 Northstar 启动组件位于 `bin/x64_retail/wsock32.dll`，随新版安装包提供。

按您的购买平台设置启动选项，直接粘贴下方参数即可，路径无需加引号：

- **EA App**：在游戏库中打开 **Titanfall 2 → ⋯ → 查看属性 → 高级启动选项**。
- **Steam**：在游戏库中右键 **Titanfall 2 → 属性 → 通用 → 启动选项**。

```text
-northstar -profile=EastStar/R2Northstar -eaststar-menu -multiple
```

---
### 2. 更新 EastStar

EastStar会倾听社区的声音，作出更适合国内泰批体质的改进。

更新也非常简单：

1. 在 [同样的位置下载](#下载客户端) 下载文件。
2. 解压后直接拖动到游戏根目录，覆盖后即更新完毕。

---
### 3. 迁移 Mod

:::tip 了解一个小知识：
一般 类似 R2XXX 的目录即启动器目录。目录当中会存放 `mod`、`plugin`、 等等内容。

使用XXX启动器，则只会加载这部分内容，所以就需要去修改对应的目录。
:::

EastStar Mod的存放位置一本固定为 `Titanfall2/EastStar/R2Northstar/mods`

其他的启动器也会在 `R2XXX/mods`下

![alt text](PixPin_2026-12-03_14-57-24.png)
> 如图 在 `Titanfall2/EastStar/R2Northstar/mods` 下存放了3个Mod


