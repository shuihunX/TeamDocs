# ksfuWeb

- **更新日期**：2026-12-07

## 目录

- [技术栈与环境](#技术栈与环境)
- [开发人员](#开发人员)
- [常用地址](#常用地址)
- [已用扩展](#已用扩展)
- [其它说明文档](#其它说明文档)

---

#### 技术栈与环境

- 技术栈：Vue 2.6 + Vue Router + Vuex + Element UI 2（框架复制自人员考试 jljcksWeb）
- Node：fnm use 16.13.1
- 仓库：git clone [http://192.168.3.203:3000/root/ksfuWeb.git](http://192.168.3.203:3000/root/ksfuWeb.git)
- 开发端口：9508（见 `vue.config.js`）
- 开始日期：2025-05

```bash
npm install
npm run serve
npm run build
```

#### 开发人员

- 前端：xpj
- 后端：原 zhr（帮 zys 写的），2025-11 起 jjs

#### 常用地址

- 线上试卷管理：[https://www.remplat.com/jljcks/ksfu/ksfuIndex](https://www.remplat.com/jljcks/ksfu/ksfuIndex)
- 本地（推荐，可测摄像头）：[http://localhost:9508/jljcks/ksfu/（或](http://localhost:9508/jljcks/ksfu/（或) `/jljcks/ksfu/ksfuIndex`）
- 内网 IP（示例）：[http://192.168.3.224:9508/jljcks/ksfu/（将](http://192.168.3.224:9508/jljcks/ksfu/（将) IP 换成本机局域网地址；**摄像头不可用**）

> **本地联调注意**：`localhost` / `127.0.0.1` / 内网 IP（`192.168.x.x`）打开时，请求头 token 由 `src/utils/request.js` 写死注入；线上（`https://www.remplat.com/jljcks/ksfu/`）则从 `localStorage` 取 token。考试录像需用 **localhost**（IP + HTTP 浏览器不允许调用摄像头）。

- 人员考试（入口/后台）：见兄弟项目 `jljcksWeb` README
- api 接口文档
  zhr：[https://docs.apipost.cn/preview/2925c19f29640993/d5d69bf5c0b9a4de?target_id=7453d579-fc6c-4210-a5d9-5ffd59bc7c5d](https://docs.apipost.cn/preview/2925c19f29640993/d5d69bf5c0b9a4de?target_id=7453d579-fc6c-4210-a5d9-5ffd59bc7c5d)
  jjs：[https://docs.apipost.net/docs/detail/6c4af6d62079000?target_id=49dc776378002&locale=zh-cn](https://docs.apipost.net/docs/detail/6c4af6d62079000?target_id=49dc776378002&locale=zh-cn)

#### 已用扩展

- Todo Tree：TODO-现在修改、FIXME-未来修改、HACK-权宜之计、BUG、XX-书签。
- Fold on Open
  作用：打开文件后，自动折叠注释的特定区域；
  设置：Fold On Open: Targets 选择 AlIMarkerRegions。

#### 其它说明文档

```
Z-项目梳理/
├── 02-文件目录结构.md
├── 11-整体说明.md
├── 21-开始考试主页.md
├── 30-试卷管理/
│   └── 31-试卷列表与组卷.md
├── 40-题库管理/
│   └── 41-题库.md
├── 50-开始考试/
│   ├── 51-答题与交卷.md
│   └── 52-考试录像.md
├── 60-原始答卷/
│   └── 61-原始答卷.md
└── 70-未启用/
    └── 71-未启用.md
```

- 20260826-考试录像：文档在兄弟项目 jljcksWeb 仓库 `Z-需求梳理/20260826-考试录像.md`
