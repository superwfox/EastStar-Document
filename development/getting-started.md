---
title: 开发入门
outline: [2, 3]
---

# 开发入门

这个 Mod 会在多人对局开始时，把当前模式和玩家数量写到服务端日志。你会用到 `mod.json`、Squirrel 脚本入口、对局回调和一个配置开关。

## 放好文件

在专用服的 `R2Northstar/mods` 下创建 `Example.MatchLog`。如果从游戏目录下的 `EastStar` 安装启动，Mod 目录是 `EastStar/R2Northstar/mods`。Mac 端把同一份示例放进 `EastStar-Dedicated-Slim/R2Northstar/mods`。

```text
Example.MatchLog/
├── mod.json
└── mod/
    └── scripts/
        └── vscripts/
            └── example_match_log.nut
```

`mod.json` 放在 Mod 根目录。

```json
{
  "Name": "Example.MatchLog",
  "Description": "对局开始时写一条服务端日志",
  "Version": "1.0.0",
  "RequiredOnClient": false,
  "ConVars": [
    { "Name": "example_match_log_enabled", "DefaultValue": "1" }
  ],
  "Scripts": [
    {
      "Path": "example_match_log.nut",
      "RunOn": "SERVER && MP && !LOBBY",
      "ServerCallback": { "After": "ExampleMatchLog_Init" }
    }
  ]
}
```

`Path` 相对于 `mod/scripts/vscripts`。`RunOn` 让脚本在多人对局的服务端加载，并跳过大厅。`ServerCallback.After` 会在服务端地图初始化回调结束后调用 `ExampleMatchLog_Init`。

## 写脚本

把下面的内容保存为 `mod/scripts/vscripts/example_match_log.nut`。清单里引用的入口函数要用 `global function` 导出。

```cpp
global function ExampleMatchLog_Init

void function ExampleMatchLog_Init()
{
    AddCallback_GameStateEnter( eGameState.Playing, ExampleMatchLog_OnPlaying )
}

void function ExampleMatchLog_OnPlaying()
{
    if ( !GetConVarBool( "example_match_log_enabled" ) )
        return

    int playerCount = 0
    foreach ( entity player in GetPlayerArray() )
    {
        if ( IsValid( player ) )
            playerCount++
    }

    printt( "[Example.MatchLog] mode", GameRules_GetGameMode(), "players", playerCount )
}
```

## 确认 Mod 已加载

1. 重启测试服并开始一场多人对局。进入 `Playing` 后，在专用服日志中找 `[Example.MatchLog]`。
2. 在服务端控制台输入 `example_match_log_enabled 0`。下次进入 `Playing` 时，这条日志就会跳过。输入 `example_match_log_enabled 1` 可以恢复。

如果找不到日志，先搜索 `ExampleMatchLog_Init`，再看日志有没有脚本编译错误。核对两个文件的位置、清单里的函数名和脚本导出的函数名，然后确认服务器已进入对局。

## 选择脚本运行位置

| VM | 常见用途 |
| --- | --- |
| `SERVER` | 对局规则、玩家连接回调和服务端日志。上面的示例在这里运行。 |
| `CLIENT` | 本机玩家、视角、游戏内特效。用 [GetLocalClientPlayer](./player.md#getlocalclientplayer) 拿到本机玩家。 |
| `UI` | 主菜单、设置等菜单界面。 |

接着可以查 [实体检查](./entity.md#isvalid)、[玩家事件](./player.md#events)、[对局回调](./game.md#addcallback-gamestateenter) 和 [控制台变量](./convar.md#functions)。
