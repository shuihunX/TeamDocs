# Cars-BIM-Web

- 更新日期：2026-11-09

## 目录

- [技术栈与环境](#技术栈与环境)
- [整体说明](#整体说明)
- [常用地址](#常用地址)
- [其它说明文档](#其它说明文档)
- [服务号菜单账号绑定](#服务号菜单账号绑定)

---

#### 技术栈与环境

- 技术栈：Vue 3 + TypeScript + Vite
- Node：fnm use 24
- 仓库：git clone http://192.168.3.203:3000/root/Cars-BIM-Web.git

```bash
npm install pnpm -g
pnpm install
pnpm run dev
# 注意 .env.development中的 API 接口路径（后端地址）。
pnpm run test
pnpm run build:prod
# 若cesium在znjz文件夹中，则 把其复制出来，删除znjz文件夹即可。打包前有严格的类型检查，若有问题直接修改即可。
```

#### 整体说明

- 智能建造管理平台，以长赣高铁江西段为基础包含多个项目(建设单位)，很多数据支持后台管理配置；框架 ty，后端部分接口对接中南大学的接口；隧道模块由中南大学开发，前端以 wujie 嵌套接入（如 `src/views/tunnel/workstage`、`src/views/tunnel/progress`），其它系统从本平台点击跳转（如隧道工点级大屏）。
- 前端：xpj、zmj；后端：ywy、jjs；总负责人：ty。
- 推荐查看 `Z-项目梳理/01-开发约定.md`。

#### 常用地址

- 平台入口
  - 线上-2.0平台：https://sso2.r93535.com/sso/#/login
  - 线上-remplat：https://www.remplat.com/znjz/#/login?cars-internal-so=true
  - 测试-南昌本地服务器208：http://192.168.3.208:9001/znjz/#/login?cars-icp-so-login=true
  - 后台管理：http://192.168.3.224:9001/znjz/#/sys
  - 后台管理-智能建造通知配置：http://localhost:9001/znjz/#/message
- 接口文档
  - remplat-线上环境：https://www.remplat.com/znjz/ibp-service/doc.html
  - 南昌本地服务器208：http://192.168.3.208:9002/ibp-service/doc.html#/home
  - jjs：http://192.168.3.137:9002/ibp-service/doc.html#/home
  - apifox-ywy：https://app.apifox.com/invite/project?token=UvN-l_BsnjkowSHWpj2fa（自己注册/登陆即可，加入项目 IBP）
  - 本地导出：`Z-CarsIBP-API文档/`
- 原型
  - 数智化工厂-xl：https://axhub.im/ax10/8097c6348581f47e/#g=1
- 账号密码
  - 平台、接口文档，可问ty、xpj（测试环境同开发环境）；原型可问xl、xpj。

#### 其它说明文档

```
Z-接口说明/
├── 接口文档/（大多是外部提供的接口）
│   ├── 0921重点关注-API文档.md
│   ├── 工点管理-有毒有害气体和工序甘特图.md
│   ├── 工点管理的仰拱和二衬-安全步距提醒统计接口.md
│   ├── 自动采集-实时工序外部接口对接文档.md
│   └── 进度管理详情接口.md
└── mockData/

Z-项目梳理/
├── 01-开发约定.md
├── 02-wujie使用方法.md
├── 03-地图使用方法.md
├── 04-登录流程.md
├── 21-隧道总览逻辑梳理.md
├── 22-隧道总览-示意图-逻辑梳理.md
├── 23-隧道总览-工点管理-下工序逻辑梳理.md
├── 23-隧道总览-工点管理-中监测状态逻辑梳理.md
├── 31-数智化工厂逻辑梳理.md
├── 51-需求说明.md
├── 91-业务相关.md
└── Git提交记录.md（本机自动生成，已 gitignore）

Z-CarsIBP-API文档/
├── 各分组文件夹/（每个接口一个 md）
└── 目录.md

Z-服务号菜单账号绑定/
├── 1-服务号菜单账号绑定.md
└── 1-office.html
```

`Z-项目梳理/Git提交记录.md` 只在本机生成，不入库。新克隆后执行 `bash scripts/install-git-hooks.sh` 安装钩子，再执行 `bash scripts/update-commit-log.sh` 可按现有历史补全记录。之后每次提交会自动追加。

#### 服务号菜单账号绑定

是一个 HTML 页面，用于服务号菜单账号绑定，见 `Z-服务号菜单账号绑定/`。
