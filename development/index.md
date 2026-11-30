---
title: API Reference
---
# API Reference

按对象查阅脚本接口。事件、对象方法和全局函数分区，继承方法自动展开。

> 基于 Northstar 官方文档，尚未逐项进行 EastStar 游戏内验证。未标明 VM 不表示在所有环境可用；Native Server 分类不代表仅限 SERVER。原文无解释的接口仅列签名，部分说明保留英文。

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
- [Vector](./vector.md)
- [Array](./array.md)
- [Table](./table.md)
- [String](./string.md)
- [Number](./number.md)
- [Mover](./mover.md)
- [TraceResults](./trace.md)
- [ConVar](./convar.md)
- [DataTable](./datatable.md)
- [Debug](./debug.md)

## 来源与许可

基于 [NorthstarDocs](https://github.com/R2Northstar/NorthstarDocs)，MIT，Copyright © 2021 R2Northstar。[许可原文](https://github.com/R2Northstar/NorthstarDocs/blob/main/LICENSE)，仓库内附完整许可。

迁移来源：

- [respawn/entities.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/entities.md)
- [respawn/callbacks.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/callbacks.md)
- [respawn/native_server/damageinfo.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/damageinfo.md)
- [respawn/native_server/codecallback.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/codecallback.md)
- [northstar/callbacks.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/northstar/callbacks.md)
- [northstar/usefulfuncs.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/northstar/usefulfuncs.md)
- [northstar/httprequests.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/northstar/httprequests.md)
- [northstar/msinterface.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/northstar/msinterface.md)
- [northstar/chathooks.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/northstar/chathooks.md)
- [respawn/damagehistory.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/damagehistory.md)
- [respawn/movers.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/movers.md)
- [respawn/rui.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/rui.md)
- [respawn/native_server/collision.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/collision.md)
- [respawn/native_server/createent.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/createent.md)
- [respawn/native_server/getent.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/getent.md)
- [respawn/native_server/convars.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/convars.md)
- [respawn/native_server/entityio.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/entityio.md)
- [respawn/native_server/gamerules.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/gamerules.md)
- [respawn/native_server/netvar.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/netvar.md)
- [respawn/native_server/damagedef.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/damagedef.md)
- [respawn/native_server/datatables.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/datatables.md)
- [respawn/native_server/debugdraw.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/debugdraw.md)
- [respawn/native_server/dev.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/dev.md)
- [respawn/native_server/hudmessages.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/hudmessages.md)
- [respawn/native_server/managedarrays.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/managedarrays.md)
- [respawn/native_server/math.md](https://github.com/R2Northstar/NorthstarDocs/blob/main/docs/Modding/reference/respawn/native_server/math.md)
