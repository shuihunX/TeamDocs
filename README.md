# TeamDocs

> 更新日期：2026-11-09

## 整体说明

- 基于 VitePress 的研发组知识库。
- 由 xpj 发起的实验性尝试。
- 推荐查看「开始使用」，文件夹是 `./开始使用/`。
- Git 历史只保留最近 5 次提交。更早的提交会删除，之后的提交也只保留最近 5 次。

## 本地运行

- Node：24（`.node-version` / `.nvmrc`，进入目录由 fnm/nvm 自动切换）
- 公司 Git 地址只改 `.vitepress/constants.js` 里的 `GIT_BASE`

```bash
npm install
npm run dev        # 浏览器打开 http://localhost:9516/TeamDocs/
npm run build      # 构建静态站点，产物位于 .vitepress/dist/
npm run preview    # 预览构建结果
```

`npm run dev`、`npm run build`、`npm run preview` 开始前会先同步各项目说明文档。
