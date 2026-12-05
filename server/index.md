---
layout: doc
title: 搭建 EastStar 服务器
description: EastStar 专用服务器搭建与启动指南
outline: [2, 3]
---

# 搭建 EastStar 服务器

:::warning 注意
此文档使用能工智人技术生成，如果你发现了错误，[可以点我反馈](https://github.com/superwfox/EastStar-Document/issues/new)。
:::

你可以在任意高性能 Win / Mac 电脑上开设EastStar服务器，本质就是运行不渲染游戏界面的《泰坦陨落 2》。

为了让互联网上的玩家可以链接到你的服务器，得使用具备公网IP的云服务器，或者购买/搭建FRP服务。
（如果你看不懂，可以问豆包。）

上架至 EastStar 服务器列表非常简单！ 请在 [官方入口](https://eaststar.top/#host) 申请。
你会在这里填写 端口 还有你所使用的 域名/IP。
> 审核将在 10 分钟内进行（工作时间：7:30 - 22:00，美国作息的朋友请等我起床）。

::::: steps

## 制作专用服务器

纯服务端无需渲染游戏画面，精简后的体积约为 **5 GiB**，方便直接上传到云主机。

1. 请先按 [安装教程](/install/) 准备好EastStar。

2. 准备好之后输入下面的命令一键搞定：

::: tip 服务端文件制作
在《泰坦陨落 2》游戏根目录 `Shift + 右键` → **在此处打开 PowerShell**：

> ⚠ 请保证C盘留有足够空间 ｜ 生成好的服务端文件夹 `EastStar-Dedicated-Slim` 会出现在桌面。

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\EastStar\prepare-dedicated.ps1
```

:::

## 启动专用服务器

你需要先在 [官方入口](https://eaststar.top/#host) 拿到开服码（格式为 `ID:端口:Key`）。

> 开服码格式示例（仅展示格式，无法用于登记）：
> ```text
> 00000000000000000000000000000000:37015:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
> ```

:::: switch

@tab 在 Windows 系统运行
将桌面生成的 `EastStar-Dedicated-Slim` 放到目标机器，双击里面的 `EastStarDedicatedServerStart.bat` 启动：

1. 首次启动按提示粘贴 `ID:端口:Key`（凭据会自动保存为同目录的 `token.json`，请勿外泄）。
2. 日志出现 `Successfully registered the local server to the master server.` 即代表已上线。

![EastStar 专用服终端](./image.png)

@tab 在 Apple Silicon Mac 上运行
1. [下载 macOS 运行时 ZIP](https://github.com/superwfox/EastStar-Runtime-MacOS/releases/download/macos-dfc8fcd4c948/EastStar-Runtime-MacOS.zip) 并解压。 
2. 将生成的 `EastStar-Dedicated-Slim` 整个文件夹放到 `Start.command` 旁边，保留原目录名。
3. 双击 `Start.command`。首次启动需要联网（需要代理），脚本会自动准备运行环境。

:::tip 特殊情况
如果 macOS 提示安装 Rosetta，按提示完成后再双击一次。
运行时需要 Python 3.9 或更新版本。若终端显示 `xcode-select: note: install requested for command line developer tools`，在 macOS 弹窗中点「安装」，等命令行工具装完后再双击 `Start.command`。如果仍提示版本不足，用 `python3 --version` 检查当前版本。
:::

4. Slim 里已有的 `token.json` 会自动复用。首次开服时，按终端提示粘贴开服码 `ID:端口:Key`。开服码不会回显，游戏启动后窗口底部会显示实时状态。

:::tip 基本操作
按 `Ctrl+C` 正常关服。
双击 `Stop.command` 可一并关闭虚拟机。

直接关闭终端窗口后，服务器会继续运行。再双击 `Start.command` 就能接回控制台。
:::

如果您的 Windows 服的加入密码需要在 Mac 控制台用 `/password` 重新设置。
Finder 无法双击启动时，参见 [macOS 运行时 README](https://github.com/superwfox/EastStar-Runtime-MacOS/blob/main/README.md#开服)。

::: warning macOS 升级注意事项

关服后，下载 `EastStar.dedicated-upgrade.*.zip`，解压到单独的文件夹。

在 Finder 中按住 **⌥ Option**，把解压后的项目拖到现有的 `EastStar-Dedicated-Slim` 根目录，逐个确认冲突。 [下载专服升级包](https://github.com/superwfox/EastStar/releases/latest)（Github链接 可能需要代理）

- 遇到同名文件夹，选择 **合并**。
- 遇到同名的升级文件，选择 **替换**。
- 如果同名文件夹只提供 **替换**，请选 **停止**，打开两边的同名文件夹，再按住 **⌥ Option** 复制其中的项目。替换整个文件夹可能丢失原有游戏文件和本地配置。 [Apple Finder 合并说明](https://support.apple.com/en-euro/guide/mac-help/mh26885/mac)

![macOS Finder 的同名文件夹提示，选择右侧的「合并」](./slim-macos-merge.png)

:::

::::

### 升级已有 Slim 专用服

关服后，下载 `EastStar.dedicated-upgrade.*.zip`。在 Windows 上，可以直接解压到现有 `EastStar-Dedicated-Slim` 根目录，也就是 `EastStarDedicatedServerStart.bat` 所在的目录，合并文件夹并覆盖同名文件。 
> [下载专服升级包](https://github.com/superwfox/EastStar/releases/latest)（Github链接 可能需要代理）

升级包更新专服启动器、DLL、内置 Mod 和终端脚本。开服码、启动参数、`/config` 设置、`autoexec_ns_server.cfg`、第三方 Mod 和插件都保留在原目录。首次开服或更换游戏底包版本时，按上面的步骤制作 Slim。

## 专用服务器食用方法

### 配置模式
打开 `EastStarDedicatedServerStart.bat` 启动的 Windows 专用服终端，输入 `/config` 并回车。

用 ↑ / ↓ 选择选项，按 Enter 或空格切换，按 Esc 返回终端。

切换后，启动器会将设置保存到专用服目录下的 `eaststar-dedicated-<端口>.cfg`。下次用相同端口启动时会自动读取。

1. ::: details 低 TPS 自动重启（默认开启）

   最近 60 秒的平均 TPS 降至目标 TPS 的 90% 或更低时，预约在本局结算后重启。例如目标为 60 TPS 时，平均值降至 54 TPS 就会预约。

   :::

2. ::: details 上传 TTDM 对局（默认关闭）

   有上传权限的服务器从下一场支持的对局开始采集，结算时上传。每服 10 分钟最多上传 3 次。关闭后停止当前对局的录制。

   :::

3. ::: details 向玩家分发 TPS（默认开启）

   开启了 TPS 显示的客户端可按 `Tab`，在计分板的 Ping 右侧查看实时 TPS。

   :::

4. ::: details 对局举报（默认开启）

   玩家可在游戏控制台用 `!report <玩家名> <原因>` 或 `！report <玩家名> <原因>` 举报。按 `Tab` 补全玩家名，原因请用一句话说明。

   :::

5. ::: details 启用密码（默认关闭）

   同步到主服后，玩家加入时须输入密码。如果尚未设置密码，首次开启时会弹出密码输入框。

   在终端输入 `/password` 并回车，可设置或更换密码并启用。密码由当前 Windows 用户加密保存在本机。旧服已有的密码会沿用，配置菜单会显示实际启用状态。

   :::

6. ::: details 对局平衡（默认开启）

   泰坦争斗按上一局的加权输出减去承伤得出净贡献排名，下一局开场前按排名蛇形分队。

   对局平衡的两个数值在该配置文件中调整。承伤扣分系数 `balance_received_penalty` 默认是 `1.0`，危险窗口的最低单次伤害 `balance_danger_min_damage` 默认是 `0`，任意正伤害都能触发。

   :::

7. ::: details 自由换边（默认开启）

   双队 PvP 中，输入 `!switch` 或 `！switch` 可换边。泰坦争斗满房时，命令发起全场调队，由服务器按比分差和命均选人。其他双队模式满房时，申请人的当局 K/D 至少等于对面最低 K/D 才能交换。

   泰坦争斗满房换边在开局 3 分钟后可用。比分差小于 4 分时不换边，大于 15 分按 15 分计算。5v5 在比分差 4–10 分时换 1 对，11–15 分时换 2 对，其他房型按人数比例调整。

   命均为总伤害除以（死亡次数 + 1）。观战者、机器人和总伤害低于 2000 的玩家不参与排名或队均值计算。服务器按个人命均与本队平均命均的比值分别排名，交换两队同名次的玩家。相邻配对在两队的比值差都小于 0.1 时，优先选择名次更高的一对。全场换边后冷却 3 分钟，每名玩家每局最多参与一次全场交换。

   :::

8. ::: details 挂机检测（默认开启）

   至少 4 名真人参赛时才计时，人数降到 3 人或更少时清空计时。存活玩家连续 100 秒未上下移动视角时，每隔 5 秒发一次私人聊天提醒，共四次。第四次提醒后再等 5 秒，视角仍未变化就移出服务器。

   :::

9. ::: details 反作弊（默认开启）

   服务端识别魔法子弹、暴力自瞄和持续锁定，首次记录会在聊天中提示。

   已登记专用服在同局记录同一类异常 5 次，或在首次提示后收到针对该玩家的一条有效举报时，会提交全网封禁。封禁确认后，服务器踢出该玩家并公告原因。

   :::

10. ::: details 手感增强（默认开启）

    专用服在多人地图初始化前应用内置预设，调整滑铲、连跳、跑墙和攀爬，将铁驭空中加速设为 `650`、铁驭状态下的计量表充能增量乘以 `1.15`，并关闭铁驭之间的碰撞。

    开关按端口保存，重启专用服后生效。关闭后，服务器继续使用原有配置，无需为此编辑 `autoexec_ns_server.cfg` 或 `ns_startup_args_dedi.txt`。

    [完整说明](/development/aitdm-tuning)

    :::

11. ::: details 泰坦种类平衡（默认开启）

    只用于泰坦争斗。每队最多两名浪人、两名北极星，等待重生的玩家也占所选机体的名额。改选已满的机体时，服务器会拒绝并发私人聊天提示。入服或重生时如果首选已满，优先沿用还有名额的旧选项，否则使用离子。备用机体不会改写玩家的保存配置。

    落地后 15 秒内可在原版菜单选好机体，再按下蹲原地换机。离落地点超过 128 游戏单位、造成或受到伤害都会结束此次换机机会。同次落地只能确认一次，超过窗口的选择在下次重生时生效。

    :::

12. ::: details 暖服缓冲（默认开启）

    双队 PvP 正式开局前，如果刚加入的真人让所在队多出一人，且两队都有真人，该玩家先进入候补观战。机器人和主动观战者不计入人数。

    两队人数可配平或正式开局时，候补玩家自动入场。对局期间继续使用服务器原有的换边规则。

    :::

13. ::: details 重生保护（默认开启）

    只用于泰坦争斗。玩家在落地换机窗口内免疫伤害，持续最多 15 秒。离落地点超过 128 游戏单位、对外造成伤害或窗口到期，保护立即结束。

    被挡下的伤害不会打断保护或换机机会。下蹲换机后继续使用原来的落地点和截止时间。可以独立于「泰坦种类平衡」开关使用。

    :::

:::::
