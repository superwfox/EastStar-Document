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
2. 首次使用默认配置时，按向导选择模式和地图。也可以按 `Esc` 跳过，之后输入 `/mode` 再选。
3. 看到 `Successfully registered the local server to the master server.`，说明主服已接受登记。再请一位外网朋友试着加入，确认游戏的 UDP 端口能连通。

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

### 选模式和地图

第一次开服，想让大家进来就打泰坦争斗，可以在 Windows 专服终端输入 `/mode`。

1. 输入 `ttdm` 或用 ↑ / ↓ 选「泰坦争斗」，按 `Enter` 进入地图池。输入一部分名称后也可以按 `Tab` 补全。
2. 用空格勾选或取消地图。`A` 全选，`R` 恢复推荐，`Esc` 返回上一步。至少留一张，按 `Enter` 保存。
3. 在大厅或房里没有真人时，新设置立即应用。有人正在打，就等这一局结束再切换。

只选一张就一直玩这张。选了多张，服务器会从当前地图以外的候选里随机挑一张。想回到默认私人大厅，在第一步选「无（默认私人大厅）」。

::: tip 已经装了改图 Mod？
启动时如果识别到已启用的地图管理 Mod，终端会列出名称，内置 `/mode`、`/skip` 和玩家投票跳图会停用。想改回内置方案，停服后禁用对应 Mod，再启动专服。
:::

### 服主常用命令

| 在 Windows 专服终端输入 | 用途 |
| --- | --- |
| `/mode` | 选择模式和地图池。跳过首次向导也能随时再选。 |
| `/skip` | 已配好地图池且在对局中时，直接跳到下一张，无需投票。 |
| `/config` | 查看或切换当前端口的配置。 |
| `/password` | 设置或更换入服密码。 |
| `version` | 查看专服 LTS 版本、发布时间和 Commit，方便与客户端核对。 |
| `：下一局换图` | 用中文冒号开头，把后面的消息发给全服。 |

玩家用的是感叹号，例如 `!skip` 才是投票。[查看玩家命令和点赞奖励](/install/#player-commands)

### 配置模式
打开 `EastStarDedicatedServerStart.bat` 启动的 Windows 专用服终端，输入 `/config` 并回车。

用 ↑ / ↓ 选择选项，按 Enter 或空格切换，按 Esc 返回终端。

切换后，启动器会将设置保存到专用服目录下的 `eaststar-dedicated-<端口>.cfg`。下次用相同端口启动时会自动读取。

1. ::: details 低 TPS 自动重启（默认开启）

   服务器看最近 **5 秒的平均 TPS**。如果目标是 60 TPS，平均值降到 54 或更低就会预约重启。目标值从 `base_tickinterval_mp` 换算，触发线始终是目标值的 90%。

   这局可以打完。服务器会在局末提醒玩家，等结算完成再重启。想取消预约，在重启前关掉这个开关即可。

   :::

2. ::: details 上传 TTDM 对局（默认关闭）

   有上传权限的服务器从下一场支持的对局开始采集，结算时上传。每服 10 分钟最多上传 3 次。关闭后停止当前对局的录制。

   :::

3. ::: details 向玩家分发 TPS（默认开启）

   开启了 TPS 显示的客户端可按 `Tab`，在计分板的 Ping 右侧查看实时 TPS。

   :::

4. ::: details 对局举报（默认开启）

   对局进行中，玩家可在游戏控制台输入 `!report 玩家名 原因`。按 `Tab` 补全玩家名，再用一句话描述看到的情况。原因至少写 5 个非空白字符，控制台最多接受 200 个 UTF-8 字节。两次举报至少间隔 30 秒。

   :::

5. ::: details 启用密码（默认关闭）

   同步到主服后，玩家加入时须输入密码。如果尚未设置密码，首次开启时会弹出密码输入框。

   在终端输入 `/password` 并回车，可设置或更换密码并启用。密码由当前 Windows 用户加密保存在本机。旧服已有的密码会沿用，配置菜单会显示实际启用状态。

   :::

6. ::: details 对局平衡（默认开启）

   泰坦争斗（`ttdm`）打完一局后，服务器会按每分钟净贡献排名。下一局预备时，留在房里的玩家按排名依次分到 A、B、B、A 队，之后重复这个顺序。没有上局排名的玩家排在后面。

   分队分数 =（加权伤害 − 承伤）÷ 参赛分钟数。参赛不足 2 分钟按 2 分钟算，避免刚进服打出一轮高伤害就排到最前面。

   旧配置里的 `balance_received_penalty` 和 `balance_danger_min_damage` 已不再读取。[查看伤害权重和分队示例](/development/ttdm-balance)

   :::

7. ::: details 自由换边（默认开启）

   双队 PvP 开打后，在聊天或游戏控制台输入 `!switch`。房间没满，你会直接换到对面。换边后等 5 秒再用。

   **泰坦争斗满房时**，你发起的是全场调队，自己可能留在原队。开局满 3 分钟、比分相差至少 4 分才可发起。分差决定换几对、从哪个名次选，两队各按当局相对强度排名，交换同名次的玩家。

   记分板伤害满 2,000 的参赛真人才进入候选。调队成功后全场冷却 3 分钟，每人每局最多参与一次全场交换。[查看分差表和相对强度算法](/development/ttdm-balance#swap)

   **其他双队 PvP 满房时**，服务器找对面当局 K/D 最低的玩家和你交换。你的 K/D 至少要和对方相同。死亡为 0 时按 1 次算。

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

14. ::: details 投票跳过地图（默认开启）

    对局中在聊天或游戏控制台输入 `!skip`。每人每局一票，**按房间人数上限的一半向上取整**。例如 10 人房来了 6 个人，仍要 5 票才通过。

    每收到一张新票，都会重新计时 30 秒。凑够票就跳到地图池的下一张。没设地图池时，服务器结束本局，交给原有流程换图。

    30 秒没人接票，这一轮就结束。票数清零，投过的人本局不能再投。计时模式会按「本轮票数 ÷ 房间容量 × 设定时长」缩短剩余时间，回合制优先扣本回合的时间。

    举个例子，10 人房一局 15 分钟，收到 2 票后没人接，计时会缩短 3 分钟。只剩 1 分钟就直接扣完，没有有效计时则不扣。

    :::

:::::
