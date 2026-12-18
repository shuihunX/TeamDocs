# xxyjgjcWeb

- **更新日期**：2026-10-28

## 目录

- [技术栈与环境](#技术栈与环境)
- [整体说明](#整体说明)
- [代码说明](#代码说明)
- [常用地址](#常用地址)
- [其它说明文档](#其它说明文档)

---

#### 技术栈与环境

- Node：fnm use 16.13.1
- 仓库：git clone [http://192.168.3.203:3000/root/xxyjgjcWeb.git](http://192.168.3.203:3000/root/xxyjgjcWeb.git)
- 开发端口：9515（见 `vue.config.js`）
- 开始日期：2024-03

```bash
npm install
npm run serve
npm run build
npm run build:staging
```

打包和部署见 `Z-项目梳理/03-打包部署.md`。

#### 整体说明

- 全称：小型预制构件厂管理系统，简称：构件厂。
- 左侧目录树按层级进入不同页面：原始，`level` 2-项目级、3-构件厂级。
- 前端：原 sym，之后 xpj；后端：jjs。

> **提示**：构件厂在工管平台 1.0 中已下线，目前仅仅在工管平台 2.0 中有。（确认人：jjs，确认日期：2026-09-02）

#### 代码说明

> 推荐直接看 `Z-项目梳理/02-文件目录结构.md`。

#### 常用地址

- 本地：[http://localhost:9515/xxyzgj/](http://localhost:9515/xxyzgj/)
- 预发：[http://172.25.65.199:8161/xxyzgjc/](http://172.25.65.199:8161/xxyzgjc/)

> **本地联调注意**：`localhost` / `192.168.3.x` 打开时，请求头由 `src/utils/request.js` 写死注入；线上则从 `localStorage` 取 `CRBIMUID`。切换后端环境时改 `vue.config.js` 里 proxy 的 `target`。

- api 接口文档
  jjs：[https://docs.apipost.net/docs/detail/6cb33633d469000?target_id=59c66b6&locale=zh-cn](https://docs.apipost.net/docs/detail/6cb33633d469000?target_id=59c66b6&locale=zh-cn)

#### 其它说明文档

功能说明以当前代码为准。总览从 `11-整体说明.md` 进。

```
Z-项目梳理/
├── 01-开发约定.md
├── 02-文件目录结构.md
├── 03-打包部署.md
├── 11-整体说明.md
├── 22-目录树与层级.md
├── 30-统计页面/
│   ├── 31-国铁级.md
│   ├── 32-建设单位级.md
│   ├── 33-项目级.md
│   ├── 34-构件厂-菜单与统计信息.md
│   ├── 35-构件厂-生产台账.md
│   ├── 36-构件厂-设备管理.md
│   ├── 37-构件厂-原材管理.md
│   └── 38-构件厂-出厂记录与基本信息.md
├── 40-系统管理/
│   ├── 40-登录.md
│   ├── 41-菜单.md
│   ├── 42-构件类型与工艺.md
│   └── 43-用户与项目.md
└── Git提交记录.md          # 本地生成，已忽略；首次执行 scripts/install-git-hooks.sh
```
