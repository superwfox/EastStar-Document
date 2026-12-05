@echo off
setlocal
pushd "%~dp0" || exit /b 1
title EastStar Docs - VitePress

where.exe node.exe >nul 2>&1
if errorlevel 1 (
    echo Node.js 24 or later is required. Install it and reopen this file.
    pause
    popd
    exit /b 1
)

if not exist "node_modules\vitepress\bin\vitepress.js" (
    echo VitePress is missing. Run npm.cmd ci in this folder, then reopen this file.
    pause
    popd
    exit /b 1
)

node.exe "node_modules\vitepress\bin\vitepress.js" dev --host 127.0.0.1 --port 5173 --strictPort
set "exitCode=%errorlevel%"
if not "%exitCode%"=="0" pause
popd
exit /b %exitCode%
