---
title: 消耗战手感与节奏参数
description: EastStar 手感增强预设及 Northstar 消耗战服务端参数参考。
outline: [2, 3]
---

# 消耗战手感与节奏参数

本页以 Northstar v1.31.16 的消耗战（`aitdm`）为例，记录 EastStar「手感增强」实际使用的值，以及服主可以手动试调的范围。**内置值**随当前 EastStar 预设生效，**参考基线**来自对应版本的引擎参数记录与 Playlist 规则，**试调范围**供自定义服务器参考。

## 配置与生效范围

- 日常开关在专用服终端的 `/config` 里调整，默认开启，按端口保存，重启后生效。专用服会在多人地图初始化前应用内置预设，因此轮换其他多人模式的服务器也会加载这组值。 [开服指南](/server/#配置模式) · [内置预设源码](https://github.com/superwfox/EastStar/blob/main/native/eaststar_handling.cfg)
- 手动调整预设中的同名参数时，先关闭「手感增强」。ConVar 可放入 `R2Northstar/mods/Northstar.CustomServers/mod/cfg/autoexec_ns_server.cfg`。Playlist 变量可合并进 `ns_startup_args_dedi.txt` 已有的 `+setplaylistvaroverrides`，每个名称后跟一个值，整组参数用双引号包住。保存后重启专用服。 [Northstar Playlist 覆盖说明](https://docs.northstar.tf/Wiki/hosting-a-server-with-northstar/server-settings/playlistvar/)
- 表中的引擎 ConVar 来自参考资料在 `server.dll` 和 `client.dll` 中记录的同步变量（`FCVAR_REPLICATED`、未设置 `FCVAR_CHEAT`）。实际联机还要验证客户端移动预测、进出泰坦和不同模式的表现。

## EastStar 内置预设

### 移动 ConVar

| 参数 | 参考基线 | 内置值 | 试调范围 | 作用 |
| --- | --- | --- | --- | --- |
| `slide_boost_cooldown` | `2` 秒 | `1.0` | `0.9–1.2` | 缩短两次滑铲加速之间的最短间隔。 |
| `slide_step_velocity_reduction` | `10` | `3` | `2–4` | 减少滑铲经过台阶时的速度扣减。 |
| `slide_max_angle_dot` | `0.6` | `0.48` | `0.45–0.5` | 放宽冲刺时允许起滑的最大偏角。阈值从 `0.6` 调到 `0.48`，对应角度约从 53° 增到 61°。 |
| `player_extraairaccelleration` | `2.0` | `2.5` | `2.4–2.6` | 调整高速下可获得的额外空中加速。 |
| `skip_time` | `0.1` 秒 | `0.14` | `0.13–0.15` | 延长落地后再次起跳可判定为 `skip` 的时间窗口。 |
| `skip_speed_reduce` | `12` | `7` | `6–8` | 减少 `skip` 触地时扣减的速度。 |
| `wallrun_slipstarttime` | `1.5` 秒 | `2.0` | `2.0` | 延后跑墙时开始下滑的时间。 |
| `wallrun_slipslowdown` | `0.5` | `0.35` | `0.35` | 调整跑墙开始下滑时的减速幅度。 |
| `automantle_cooldown` | `0.25` 秒 | `0.15` | `0.15` | 缩短两次自动攀爬的最短间隔。 |
| `automantle_gun_enable_height` | `33` | `27` | `26–28` | 降低攀爬中恢复开火所需的高度。 |

### Playlist 变量

| 参数 | 参考基线 | 内置值 | 试调范围 | 作用 |
| --- | --- | --- | --- | --- |
| `custom_air_accel_pilot` | `500` | `650` | `620–700` | 写入铁驭的 `airAcceleration`，用于调整空中转向的加速度。 |
| `earn_meter_pilot_multiplier` | `1.0` | `1.15` | `1.1–1.15` | 将倍率应用于铁驭的普通和超载充能增量。 |
| `no_pilot_collision` | `0` | `1` | `0` 或 `1` | 设为 `1` 时关闭铁驭间碰撞，减少门口等狭窄位置互相阻挡。 |

泰坦争斗（`ttdm`）的参赛玩家直接以泰坦出场。泰坦核心充能读取独立的 `earn_meter_titan_multiplier`，内置预设沿用模式或服主配置的值。

## 可选调节项

这些参数留给服主单独配置。

| Playlist 变量 | 参考基线 | 试调值 | 作用 |
| --- | --- | --- | --- |
| `earn_meter_titan_multiplier` | `1.0` | `1.05–1.1` | 调整泰坦核心的充能收益。 |
| `featured_mode_amped_tacticals` | `0` | `1` | 启用强化战术技能。 |
| `featured_mode_tactikill` | `0` | `1` | 启用击杀补充战术技能冷却的规则。可与强化战术技能分开试调。 |

参考资料还记录了 `featured_mode_turbo_titans`，用于加快泰坦冲刺和核心节奏。当前可查的 Northstar 脚本中未找到该变量的读取位置，采用前请在目标版本中验证。

::: details 滑铲、跳跃与连跳

| ConVar | 参考基线 | 作用 |
| --- | --- | --- |
| `slide_auto_stand` | `0` | 滑铲结束时自动站起。 |
| `slide_whileInAir` | `0` | 允许在空中开始滑铲并获得加速。 |
| `jump_graceperiod` | `0.2` | 离开边缘后仍可起跳的宽限时间，单位为秒。 |
| `jump_keyboardgraceperiodmin` | `0.2` | 起跳后键盘转向保持全强度的时间，单位为秒。 |
| `jump_keyboardgraceperiodmax` | `0.5` | 起跳后键盘转向衰减至零的时间，单位为秒。 |
| `jump_keyboardgrace_strength` | `0.7` | 宽限期内速度朝新输入方向调整的比例。 |
| `jump_keyboardgrace_max` | `0.7` | 宽限期内速度改变量相对冲刺速度的上限。 |
| `skip_jump_height_fraction` | `0.75` | `skip` 的跳跃高度比例。 |
| `skip_replenish_double_jump` | `1` | `skip` 后恢复二段跳。 |
| `skip_speed_retain` | `450` | `skip` 扣速时保留的速度下限。 |

:::

::: details 跑墙与蹬墙

| ConVar | 参考基线 | 作用 |
| --- | --- | --- |
| `wallrun_enable` | `1` | 启用跑墙。 |
| `wallrun_allowed_wall_dist` | `13` | 跑墙时脚部与墙面之间的允许距离。 |
| `wallrun_retry_interval` | `0.07` | 空中碰墙后重新判断能否起墙的间隔，单位为秒。 |
| `wallrun_upWallBoost` | `250.0` | 开始跑墙时向上的初始速度增量。 |
| `wallrun_upwardAutoPush` | `0.65` | 沿墙按前进时附加的向上输入量。 |
| `wallrun_gravityRampUpTime` | `1.0` | 跑墙重力恢复到全量所需的时间，单位为秒。 |
| `wallrun_fallAwaySpeed` | `70.0` | 脱墙下落时远离墙面的速度。 |
| `wallrun_pushAwayFallOffTime` | `0.05` | 输入远离墙面方向后脱墙所需的持续时间，单位为秒。 |
| `wallrun_repelEnable` | `1` | 启用蹬墙后的离墙推力。 |
| `wallrun_repelSoftness` | `5.0` | 控制离墙速度的缓和程度。 |
| `wallrun_angleChangeMinCos` | `0.8` | 连续跑墙时允许墙面转折的角度余弦阈值。 |
| `wallrun_rotateMaxRate` | `3` | 沿曲墙转向的最大角速度，单位为弧度每秒。 |
| `wallrun_slipduration` | `1.0` | 跑墙下滑过渡到完全受重力控制的时间，单位为秒。 |
| `wallrun_slipvel` | `70` | 跑墙开始下滑时向下的速度增量。 |
| `wallrun_noInputSlipFrac` | `0.7` | 无方向输入时的最低下滑比例。 |
| `wallrun_hangStopTime` | `0.5` | 瞄准挂墙时减速至停止所需的时间，单位为秒。 |
| `wallrun_hangslipstarttime` | `3.0` | 挂墙开始下滑前的时间，单位为秒。 |

:::

::: details 自动攀爬

| ConVar | 参考基线 | 作用 |
| --- | --- | --- |
| `automantle_enable` | `1` | 启用自动攀爬。 |
| `automantle_height` | `80.0` | 允许自动攀爬的最大台阶高度。 |
| `automantle_searchdist` | `5.0` | 向前搜索可攀爬边缘的距离。 |
| `automantle_forwarddist` | `30.0` | 攀爬时向前探测落脚点的距离。 |
| `automantle_mindist` | `18.0` | 攀爬时向前位移的最小距离。 |
| `automantle_maxangle_push` | `50` | 自动攀爬允许的最大输入方向偏角。 |
| `automantle_maxangle_view` | `50` | 自动攀爬允许的最大视角偏差。 |
| `automantle_wallrun_maxangle_view` | `45` | 跑墙接自动攀爬时允许的最大视角偏差。 |

:::

## 消耗战参考基线

参考记录以 `private_match` 下运行的 `aitdm` 为准。服务器配置、地图和模式覆盖可以改变最终值。

| 规则 | 参考值 |
| --- | --- |
| 分数、时限与人数 | `scorelimit 650`、`timelimit 15`、`max_players 12` |
| 重生 | `respawn_delay 0.0`、`player_force_respawn 5`。Northstar 的强制重生计时从重生按钮出现时开始。 |
| 泰坦计时 | `titan_build_time 180`、`titan_rebuild_time 180`、`titan_core_build_time 200` |
| 充能和生命 | `earn_meter_pilot_multiplier 1.0`、`earn_meter_pilot_overdrive 1`、`earn_meter_titan_multiplier 1.0`、`pilot_health_multiplier 1.0` |

其他常用变量有 `promode_enable`（默认 `0`，启用后重生发放 `promode` 武器 Mod）、`respawnprotection`（默认 `0.0` 秒）、`classic_mp`（参考默认 `1`，设为 `0` 可跳过开局空投）和 `fp_embark_enabled`（第一人称登机与处决）。 [Northstar Playlist 变量](https://docs.northstar.tf/Wiki/hosting-a-server-with-northstar/server-settings/playlistvar/)

多人铁驭回血由 `Northstar.CustomServers` 的 `_health_regen.gnut` 控制。普通铁驭受伤后等待 5 秒，快速回血被动等待 2.5 秒，基础回复量为每个脚本周期 6 HP。这三个数值由脚本设置。

## 调整后的验证

- `custom_air_accel_pilot` 的基准为 `500` 单位/秒²。脚本会在重生、更换配装和进出泰坦时重新设置它，调完后检查这几个场景的移动表现。
- ConVar 会影响整台专用服的多人地图。轮换 LTS 或 TTDM 时也要验证；如果只希望调整消耗战，可以用服务端 Mod 按模式应用配置。
- 试调移动预设时可先沿用 `slide_whileInAir 0`、`slide_auto_stand 0`、`sv_friction 4`、`sv_stopspeed 100` 和 `host_timescale 1.0` 的参考基线，避免同时改变多项物理规则。
- EastStar 反作弊对持续锁定的采样会检查目标速度。大幅调高移动参数后，检查实际联机时的移动预测和反作弊日志。
