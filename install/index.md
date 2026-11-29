---
layout: home
title: 安装 EastStar
description: EastStar 客户端安装指南
outline: [2, 3]
banner: /images/temp.png
navbar: false
---


请确保您已经安装 泰坦陨落2；
EastStar可以让你同时游玩官服和EastStar，无需隔离环境。

:::: steps

## 下载客户端

前往 [下载页面](https://github.com/superwfox/EastStar/releases/latest)，获取最新版本的 EastStar 客户端。

如果您没有代理能力，可以前往[QQ群文件](https://qm.qq.com/q/bg0fiK1Yl2)下载整合包。

## 安装客户端

通过 Steam 或 EA App 找到 Titanfall 2 的安装目录。

::: tip 以 Steam 为例：

1. 右键点击 Titanfall 2。
2. 选择管理 -> 点击浏览本地文件。
:::


旧版文件曾散放在游戏根目录时，建议先解压新版，再双击解压目录里的 `sweep.bat`。按提示输入游戏根目录，核对待清理的文件后输入 `Y`。旧 `R2Northstar` 里的 Mod 和插件会保留，脚本会列出名称和安装新版后的迁移命令。

将解压之后的 `EastStar` 文件夹放到游戏根目录。已经使用这个目录结构的玩家，关闭游戏后把新版解压到同一位置并覆盖同名文件即可。

完成安装后目录应该如下所示：

```text
Titanfall 2/
├── Titanfall2.exe
└── EastStar/
    ├── EastStarClient.exe
    ├── EastStar Client.lnk
    ├── NorthstarLauncher.exe
    ├── EastStarDedicatedServerStart.bat
    ├── EastStarDedicatedServerStart.ps1
    ├── EastStarDedicatedServerStart.cs
    ├── prepare-dedicated.ps1
    ├── sweep.bat
    ├── sweep.ps1
    ├── bin/x64_dedi/
    └── R2Northstar/
        ├── Northstar.dll
        ├── LEGAL.txt
        ├── mods/
        └── plugins/
```

::: success 【√】 安装完成！
您可以右键点击 `EastStarClient.exe`，选择 **发送到 → 桌面快捷方式**，或者固定到任务栏，方便使用。
:::

::::
