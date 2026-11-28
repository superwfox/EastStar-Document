# EastStar Document

EastStar 的中文文档站。VitePress 项目根目录是当前仓库，页面以 Markdown 编写。

## 本地开发

使用 Node.js 24 和 npm。

```powershell
npm.cmd ci
npm.cmd run dev
```

生成静态站点。

```powershell
npm.cmd run build
```

构建输出为 `.vitepress/dist`。本仓库部署为文档站时，从仓库根目录构建并使用这个静态目录。
