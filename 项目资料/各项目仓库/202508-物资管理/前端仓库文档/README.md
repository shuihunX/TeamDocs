# wzglWeb

> 更新日期：2026-11-26
> 自购物资管理系统前端主说明：环境、启动、代码约定；架构与易忘点详见同级 `R-项目梳理.md`。

#### 技术栈与环境

- 技术栈：若依 RuoYi-Vue（Vue 2 + Element UI）；本项目实际多用到路由配置、权限判断，业务相对简单
- 若依文档：https://gitee.com/y_project/RuoYi-Vue
- Node：fnm use 16.20.2
- 仓库：git clone http://192.168.3.203:3000/root/wzglWeb.git
- 开发端口：9510（见 `vue.config.js`）
- 开始日期：2025-08；2025-12 起 xpj 接手前端

```bash
npm install --registry=https://registry.npmmirror.com
npm run dev
npm run build:stage
npm run build:prod
```

- 建议不要用 cnpm 装依赖（易出诡异 bug）；可用上面 npmmirror 加速。

#### 整体说明

- 自购物资管理系统，部署名 wzgl；生产 `publicPath` 为 `/wzgl/`。
- 主要业务：首页统计、物资价格台账、物资价格偏差率管理；按公司/项目/标段树切换范围。
- 无独立登录页。开发环境的请求头 token 写在 `src/utils/request.js`，直接打开页面即可。
- 复杂逻辑（层级、施工/监理填报、请求与 GetInfo 等）：见 `R-项目梳理.md`。

#### 开发人员

- 前端：原 sym，2025-12 起 xpj
- 后端：jjs

#### 代码说明

1. 主要模块说明：
   - src/views/home/index.vue：首页(统计信息的)。
   - src/views/thing/index.vue：物资价格台账-首页(路由是：/price)。
   - src/views/pricedeviation/index.vue：物资价格偏差率管理-首页(路由是：/deviation)。
2. 若依框架本身带的 system/monitor/tool 等菜单，本业务基本不用；以物资相关页面为准。

#### 常用地址

- 线上：按运维部署，路径一般为 `https://www.remplat.com/wzgl/`
- 开发环境给同事：`http://192.168.3.224:9510/wzgl/`
  - 这个地址会清掉浏览器里上次留下的角色、用户信息（`src/utils/clearDevCache.js`）
  - 开发环境的 token 写在 `src/utils/request.js`，只方便本地直接打开
- api 接口文档
  jjs：https://docs.apipost.net/docs/detail/4e5b6e81f8ad000?target_id=be42e25b7f013

#### 已用扩展

- Fold on Open
  作用：打开文件后，自动折叠注释的特定区域；
  设置：Fold On Open: Targets 选择 AlIMarkerRegions。
