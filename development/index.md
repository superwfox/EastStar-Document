---
title: API 参考
---
# API 参考

按对象查阅 EastStar Squirrel Mod 接口。事件、对象方法、全局函数分区，适用的继承方法自动展开。

第一次写 Mod，可以先跟着 [开发入门](./getting-started.md) 完成一个服务端示例，再回这里查函数签名。

> 公开条目有中文用途说明，并经过脚本定义、调用记录或原生注册清单佐证。标有「源码依据」的条目可按 VM 查看本次核对所用的源码。其他条目的 VM 标注来自上游资料，部分仍在核对。运行时行为请在目标版本中验证。

## 常用接口

| 你想做什么 | 从这里开始 |
| --- | --- |
| 检查实体能否访问、是否存活 | [IsValid](./entity.md#isvalid) · [IsAlive](./entity.md#isalive) |
| 遍历玩家、获取本机玩家 | [GetPlayerArray](./player.md#getplayerarray) · [GetLocalClientPlayer](./player.md#getlocalclientplayer) |
| 处理玩家连接、离开和重生 | [Player 事件](./player.md#events) |
| 读取对局状态、在开局时执行代码 | [GetGameState](./game.md#getgamestate) · [AddCallback_GameStateEnter](./game.md#addcallback-gamestateenter) |
| 读取 Mod 配置或游戏控制台变量 | [ConVar 全局函数](./convar.md#functions) |

## 对象

- [Entity](./entity.md)
- [Player](./player.md)
- [Weapon](./weapon.md)
- [Prop](./prop.md)
- [ScriptProp](./scriptprop.md)
- [Projectile](./projectile.md)
- [Grenade](./grenade.md)
- [Missile](./missile.md)
- [TitanSoul](./titansoul.md)
- [NPC](./npc.md)
- [Titan](./titan.md)
- [Dropship](./dropship.md)
- [Drone](./drone.md)
- [SentryTurret](./sentryturret.md)
- [FirstPersonProxy](./firstpersonproxy.md)
- [PlayerDecoy](./decoy.md)
- [Turret](./turret.md)
- [TitanCockpit](./titancockpit.md)
- [ParticleSystem](./particle.md)
- [VortexSphere](./vortex.md)
- [Explosion](./explosion.md)
- [DamageInfo](./damageinfo.md)
- [DamageHistory](./damagehistory.md)
- [Game](./game.md)
- [RUI](./rui.md)
- [Network](./network.md)
- [HTTP](./http.md)
- [Server](./server.md)
- [Chat](./chat.md)
- [String](./string.md)
- [Mover](./mover.md)
- [TraceResults](./trace.md)
- [ConVar](./convar.md)
- [Asset](./asset.md)
- [Time](./time.md)
- [File](./file.md)
- [Dialog](./dialog.md)
- [HUD](./hud.md)

## 来源与许可

基于 [NorthstarDocs](https://github.com/R2Northstar/NorthstarDocs)（MIT，Copyright © 2021 R2Northstar）及 [NorthstarMods](https://github.com/R2Northstar/NorthstarMods)。原始文档许可保留于仓库；源码佐证记录在内部 API 数据库。

原生注册参考：[NorthstarMods natives.json](https://github.com/R2Northstar/NorthstarMods/blob/426ce10ac4bcd25df9e52442dc77598ec035bce6/.github/natives.json)。
