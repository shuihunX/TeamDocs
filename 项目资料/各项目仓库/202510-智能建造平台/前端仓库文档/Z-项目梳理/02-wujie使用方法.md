# 02-wujie 使用方法

- 更新日期：2026-11-04
- 本文件按当前代码记录无界（wujie）的接入方式。外部系统（中南大学隧道、桥梁、路基等）不在本仓库开发，本平台负责拼单点地址，再以内嵌或新窗口打开。

## 目录

- [相关文件](#相关文件)
- [两种用法](#两种用法)
- [页面内嵌](#页面内嵌)
- [新窗口打开](#新窗口打开)
- [地址怎么拼](#地址怎么拼)
- [现有嵌入页](#现有嵌入页)
- [新增一页](#新增一页)

## 相关文件

| 作用 | 位置 |
| --- | --- |
| 依赖 | `package.json` 中 `wujie-vue3` |
| 全局注册 | `src/main.ts`：`app.use(WujieVue)` |
| 打包拆包 | `vite.config.ts`：`node_modules/wujie` 打进 `vendor-wujie` |
| 嵌入组件 | `src/components/WujieApp/index.vue`，自动注册为 `WujieApp`，页面不用再 import |
| 拼地址 | `src/utils/wujie.ts`：`generateWujieUrl`、`buildSinglePointUrl` |
| 单点接口 | `src/api/auth/index.ts`：`getSinglePoint`（`/api/auth/sso-cars-encryption`）、`getAPPSinglePoint`（`/api/auth/sso-cars-encryption-appid`） |
| 外部根地址 | `VITE_APP_OUTER_BASE_ROUTE`；电子沙盘另用 `VITE_APP_YT_BASE_ROUTE` |

开发、QA 的外部根地址是 `https://apps.hnzzyc.com:8080/portal2`；测试、生产是 `https://www.remplat.com/znjz`。子应用路径一般接在这个根后面，例如 `/portaljs/#/ifrcjsd-home`。

骨干网登录 `src/utils/backboneSso.ts` 也调用 `getSinglePoint`，那是登录本平台自己，和下面的页面嵌入不是同一条链路。

## 两种用法

1. **页面内嵌**：菜单页里放 `<WujieApp>`，地址用 `generateWujieUrl` 生成。隧道、桥梁、路基、邻近营业线、电子沙盘、进度统计、隧道总览「对比」弹窗都是这种。
2. **新窗口**：不渲染组件，`await generateWujieUrl(...)` 后 `window.open`。主工作台、隧道总览「更多链接」是这种。`isRedirect` 传 `1`。

## 页面内嵌

页面只负责给出子应用名和地址，组件负责加载和渲染。

```vue
<template>
  <div class="tunnel_workstage">
    <WujieApp name="/ifrcjsd-work-procedure-record" :url="wujieWorkstageUrl" :degrade="false" />
  </div>
</template>

<script setup lang="ts">
import { generateWujieUrl } from '@/utils/wujie'

const wujieWorkstageUrl = computed(() =>
  generateWujieUrl(import.meta.env.VITE_APP_OUTER_BASE_ROUTE + '/portaljs/#/ifrcjsd-work-procedure-record'),
)
</script>
```

`url` 可以是字符串，也可以是 `generateWujieUrl` 返回的 Promise。地址还没出来时，组件显示「加载中...」。

`name` 在现有页面里写成子应用路由名（如 `/ifrcjsd-home`），同一页保持唯一即可。

外层容器需要有高度，组件本身是 `width/height: 100%`。现有页都在外层写了 `height: 100%; overflow: hidden`。

### degrade 决定怎么渲染

`WujieApp` 默认 `degrade=true`。`createWujieConfig` 里把 `exec` 固定成 `false`，页面上写的 `:exec` 不会进配置。实际只看 `degrade`：

- `degrade=true`：原生 iframe。`sandbox` 为 `allow-scripts allow-same-origin allow-forms allow-popups allow-downloads`，并允许麦克风、摄像头、定位。隧道总览、桥梁、路基、邻近营业线、电子沙盘用这个。
- `degrade=false`：走 `WujieVue`，`exec` 仍是 `false`。工序、进度、安全、质量、机械、周报、三自管理、进度统计、对比弹窗用这个。

保活 `alive` 默认 `false`。iframe 模式不保活。

## 新窗口打开

主工作台 `src/views/tunnel/workBench/index.vue`，以及隧道总览更多链接 `src/views/tunnelOtherTabs/tabs/workbench/useWorkbenchMenus.ts`，菜单来自 `getMenuList`，点击时用菜单上的 path、type、isCars、appId、areaCode 拼地址：

```ts
const finalUrl = await generateWujieUrl(
  module.path,
  module.type,
  module.isCars,
  String(module.appId),
  module.areaCode,
  1,
)
window.open(finalUrl, '_blank', 'noopener,noreferrer')
```

拼失败时退回 `window.open(module.path)`。path 为空时主工作台提示去微信小程序「REM工程智能建造」查看。

「通知配置」不走无界，直接打开 `module.path`。

## 地址怎么拼

入口是 `generateWujieUrl(appPath, type, isCars, appId, areaCode, isRedirect)`。

| 参数 | 默认 | 含义 |
| --- | --- | --- |
| appPath | 必填 | 子应用完整地址，或菜单里配置的 path |
| type | `0` | `0` 走下面的 EMP-Token / 单点分支；非 `0` 走应用单点 `getAPPSinglePoint` |
| isCars | `0` | `1` 且 `type=0` 时不再拼 appKey、projectId、sectionId，原样返回 appPath（tunnel7 除外，仍会补项目、标段） |
| appId | `2010578032230211586` | 单点应用 id。页面内嵌不传，用这个默认值 |
| areaCode | `''` | 仅 `type !== 0` 时传给 `getAPPSinglePoint` |
| isRedirect | `0` | `0` 内嵌：带 `layout=False`。`1` 新窗口：路径按跳转规则改写，不再强制 `layout=False` |

页面内嵌只传 `appPath`。新窗口把菜单字段和 `isRedirect=1` 都传上。

### type = 0

先看 cookie 里有没有 `EMP-Token`（`getEmpToken()`），再看 `isCars`、`isRedirect`。

有 EMP-Token、`isCars=0`、`isRedirect=0`（页面内嵌常见情况）：

- 地址已经包含 `VITE_APP_OUTER_BASE_ROUTE`：只补 `layout=False`，不再要 appKey。
- 不包含：调用 `buildSinglePointUrl`，补 `appKey`、`layout=False`、`isSouceId=true`。

有 EMP-Token、`isCars=0`、`isRedirect=1`（新窗口）：

- path 含 `sdjxh`：把 `znjz-sso` 换成 `appType/home`（没有 appType 就换成 `home`），查询参数名 `appType` 改成 `type`。
- path 含 `tunnel7` 或 `camera/construction-play`：补 `layout=False&isSouceId=true`，不再要 appKey。
- path 不含 `znjz-sso`：走 `buildSinglePointUrl`，只补 `appKey`、`isSouceId=true`。
- 其余：把 `znjz-sso` 换成 `home`。

没有 EMP-Token 且 `isCars=0`：一律走 `buildSinglePointUrl`。

`isCars !== 0`：地址保持 appPath，不再拼 appKey。

`buildSinglePointUrl` 用当前用户、当前项目、当前标段调用 `getSinglePoint`，把返回密文作为 `appKey`。查询参数名是代码里的 `isSouceId`，对接时保持这个拼写。

### type ≠ 0

调用 `getAPPSinglePoint`，入参 `{ id: appId, appId: '', areaCode }`，返回值拼成 `appKey`。不再走 EMP-Token 分支。

### 项目、标段

拼完 appKey 之后，当前有项目 id、且不是「isCars=1 且 isRedirect=0」时，再追加 `projectId`。标段 id 同样追加 `sectionId`。path 含 `tunnel7` 时，只要当前有项目或标段，也会追加，不受 isCars、isRedirect 限制。

## 现有嵌入页

`degrade=false`（走 WujieVue）：

| 页面 | 路由 | 子应用 |
| --- | --- | --- |
| 工序管理 | `/tunnel/workstage` | `/portaljs/#/ifrcjsd-work-procedure-record` |
| 进度分析 | `/tunnel/progress` | `/portaljs/#/ifrcjsd-progress-analysis` |
| 安全管控 | `/tunnel/safety` | `/portaljs/#/ifrcjsd-security-control` |
| 质量管控 | `/tunnel/quality` | `/portaljs/#/ifrcjsd-quality-control` |
| 机械装备 | `/tunnel/machine` | `/portaljs/#/ifrcjsd-equipment-manage` |
| 周报 | `/tunnel/weeklyReport` | `/portaljs/#/ifrcjsd-export-weekly-report` |
| 三自管理 | `/tunnel/three-manager` | `/szgl/#/home` |
| 进度统计（轨道/四电/站房看板里的隧道块） | `src/views/dashboard/progressStats.vue` | `/portaljs/ifrcjsd-progress-stats`（这段路径没有 `#`） |
| 隧道总览对比弹窗 | `src/views/tunnelOtherTabs/tabs/j11-overviewTabs/i_overviewTabs.vue` | `/portaljs/#/ifrcjsd-loop-compare` |

`degrade=true`（原生 iframe）：

| 页面 | 路由 | 子应用 |
| --- | --- | --- |
| 隧道总览（旧） | `/tunnel/overview` | `/portaljs/#/ifrcjsd-home` |
| 桥梁总览 | `/bridge/bridge-overview` | `/portaljs/#/ifrcjql-home` |
| 下部结构施工监测 | `/bridge/bridge-substructure` | `/portaljs/#/ifrcjql-substructure-monitor` |
| 连续梁施工管理 | `/bridge/bridge-continuous` | `/portaljs/#/ifrcjql-continuous-beam` |
| 运架一体化管理 | `/bridge/bridge-transit` | `/portaljs/#/ifrcjql-transit-bridge` |
| 路基总览 | `/roadbed/ljgc-overview` | `/portaljs/#/ifrcjlj-home` |
| 路基地基处理 | `/roadbed/ljgc-foundation` | `/portaljs/#/ifrcjlj-foundation` |
| 路基填筑 | `/roadbed/ljgc-subgrade` | `/portaljs/#/ifrcjlj-subgrade-fill` |
| 邻近营业线 | `/other/jyx` | `/jyx/#/znjz-cg` |
| 电子沙盘 | `/bim` | `VITE_APP_YT_BASE_ROUTE`，不拼 portal 路径 |

`/tunnel/cg-overview` 是本仓库自己的隧道总览，整页不嵌无界；只有其中「对比」弹窗嵌入 `/ifrcjsd-loop-compare`。

## 新增一页

1. 在对应 `src/views/.../index.vue` 放 `WujieApp`，`name` 用子应用路由名。
2. `url` 用 `generateWujieUrl(VITE_APP_OUTER_BASE_ROUTE + 子路径)`。和现有 portal 页一样、已带外部根地址时，有 EMP-Token 就只会补 `layout=False`。
3. 子应用需要无界容器时写 `:degrade="false"`；普通页面用默认 iframe（`degrade=true`）。
4. 外层容器写满高，避免 iframe 高度为 0。
5. 在 `src/router/index.ts` 配路由和权限码。
6. 若是工作台菜单跳外链，不要写死页面，把 path、type、isCars、appId 配到后台菜单，点击逻辑已经会调用 `generateWujieUrl(..., 1)`。
