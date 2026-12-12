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

把解压后的 `EastStar` 文件夹放到 **游戏根目录**，和原版 `Titanfall2.exe` 放在同一层。

想从 EA App 或 Steam 启动 EastStar，还要把包里的 `bin` 合并到游戏根目录。如果已有其他启动器的 `wsock32.dll`，只用金色图标启动就可以跳过这一步，保留原来的文件。

> 如果您之前安装过其他的启动器，感觉文件夹里乱七八糟，可以先使用解压目录里的 `sweep.bat`，再将解压内容放到游戏根目录。
:::details sweep.bat 功能说明：
关闭游戏和专服，从完整解压的 `EastStar` 文件夹运行 `sweep.bat`。如果提示输入路径，选原版 `Titanfall2.exe` 所在的目录。

脚本会列出识别到的旧启动组件和实验目录。确认清单后输入 `Y`，这些项目会移到游戏目录旁的 `EastStar-Sweep-*`，需要时可按原路径移回。旧 `R2Northstar` 里的 Mod 和插件会保留，终端会列出迁移命令。日常更新可以直接覆盖安装。
:::

完成安装后目录应该如下所示：

```text
Titanfall 2/
├── Titanfall2.exe
├── bin/x64_retail/wsock32.dll    （从游戏库启动时用）
├── EastStar/
│   ├── EastStar Client.exe
│   ├── Titanfall2.exe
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

如果您想从游戏库直接启动 EastStar，或在游戏关闭时通过 EA 邀请启动 EastStar，请先把安装包里的 `bin` 合并到游戏根目录。

> 按您的购买平台设置启动选项，直接粘贴下方参数即可：

- **EA App**：在游戏库中打开 **Titanfall 2 → ⋯ → 查看属性 → 高级启动选项**。
- **Steam**：在游戏库中右键 **Titanfall 2 → 属性 → 通用 → 启动选项**。

```text
-northstar -profile=EastStar/R2Northstar -eaststar-menu -multiple
```

---
### 2. 更新 EastStar

EastStar会倾听社区的声音，作出更适合国内泰批体质的改进。

更新也非常简单：

1. [下载新版客户端](#下载客户端) 并解压。
2. 关闭游戏，把新版 `EastStar` 合并到原目录，覆盖同名文件。从游戏库启动的玩家也一起更新 `bin`。

---
### 3. 迁移 Mod

:::tip 了解一个小知识：
每个启动器有自己的 `R2XXX` 目录，里面存放着 Mod 和插件。装好了 Mod，进游戏却没看到，可以先检查放对了目录没有。
:::

关闭游戏，从旧启动器的 `R2XXX/mods` 中找到需要的 Mod，把对应文件夹复制到 `Titanfall2/EastStar/R2Northstar/mods`。遇到同名的内置 Mod，请保留新版安装包里的文件。

![alt text](PixPin_2026-12-03_14-57-24.png)
> 如图 在 `Titanfall2/EastStar/R2Northstar/mods` 下存放了3个Mod

### 4. 查看版本

进入 EastStar 后，按 `~` 打开游戏控制台，输入 `version`。排查问题时，把 **LTS 版本号和 Commit** 一起发给服主。同为 `1.31.16` 的两个安装包，里面的脚本也可能不同。

### 5. 给玩家点赞

队友帮你扛住了最后一轮火力，或者对面的浪人打得确实漂亮，都可以送他一个赞。

1. 在赛前预备、撤离或赛后结算时打开记分板。键鼠按 `Tab`，如果还没出现选中框，按 `Home` 进入选人。
2. 用滚轮或 ↑ / ↓ 选中玩家，按**近战键**点赞。改过键就用你设置的键，没绑定时用 `F`。手柄按十字键右进入选人，选好后再按一次十字键右点赞。
3. 名字前出现 `[+]` 就是送到了。对方还没领奖时，选中同一人再按一次就能撤回，名额也会还给你。

也可以直接在**游戏聊天栏**发送 `!like 玩家名`。每局可以赞一名其他玩家。离开可点赞阶段后还有 3 秒缓冲，看到提示但按不了时，留意聊天栏里的原因。

**收到赞去哪里领？** 回到 EastStar 多人大厅，打开「网络 → 收件箱」，选中「战地嘉奖」，点击「领取 200 点数」。三个人给你点赞，就有三封邮件，可以分别领取。若提示上局存档正在同步，稍等再领即可。

### 6. 常用对局命令 {#player-commands}

下面的命令也支持全角感叹号 `！`。服主可以在 [专服配置](/server/#配置模式) 里开关换边、跳图和举报。

| 想做什么 | 输入位置 | 示例 |
| --- | --- | --- |
| 给玩家点赞 | 聊天栏 | `!like Pilot` |
| 换边或发起调队 | 聊天栏或控制台 | `!switch` |
| 投票跳图 | 聊天栏或控制台 | `!skip` |
| 举报玩家 | 控制台 | `!report Pilot 多次在出生点恶意挡路` |

把 `Pilot` 换成游戏里的名字。举报时可以按 `Tab` 补全，原因请写清楚发生了什么。


