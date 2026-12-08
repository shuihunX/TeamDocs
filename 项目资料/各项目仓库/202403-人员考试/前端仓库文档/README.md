# jljcksWeb

- **更新日期**：2026-12-07

## 目录

- [技术栈与环境](#技术栈与环境)
- [整体说明](#整体说明)
- [开发人员](#开发人员)
- [代码说明](#代码说明)
- [常用地址](#常用地址)
- [已用扩展](#已用扩展)
- [其它说明文档](#其它说明文档)

---

#### 技术栈与环境

- 技术栈：Vue 2.6 + Vue Router + Vuex + Element UI 2 + ECharts
- Node：fnm use 16.13.1
- 仓库：git clone http://192.168.3.203:3000/root/jljcksWeb.git
- 开发端口：9506（见 `vue.config.js`）
- 开始日期：2024-03

```bash
npm install
npm run serve
npm run build
```

#### 整体说明

- 人员考试管理系统，部署名 jljcks（监理进场考试）；代码里仍多见历史名 ScoreWeb。
- 考试作答在兄弟项目考试服务 `ksfuWeb`；本仓库负责统计、配置与入口。
- 试卷上传（`system/j08-shijuan-shangchuan`）：iframe 嵌入考试服务的试卷管理页（`ksfuIndex`）；需要上传试卷时，进人员考试后台即可直接操作，不必单独开考试服务项目。
- 复杂逻辑（权限、双壳布局、模块启用状态等）：见下方 [其它说明文档](#其它说明文档)。
- 本地开发：`Home1.vue` 右上角「…」下有红色【仅开发环境】入口（施工/监理/超管工作台等），靠 `isDevelopment`（`NODE_ENV === development`）控制；可按同样方式继续加其它权限入口，正式打包不会出现，无需注释掉，与线上权限互不影响。

#### 开发人员

- 前端：xpj
- 后端：原 zys，2025-11 起 jjs

#### 代码说明

1. t11-newCss 文件夹：
   2024-09-24，新样式已发布，以后用 ScoreWeb/src/views/t11-newCss/ 下的文件；主要是统计页面的文件。
2. l1-homeBannerComponents 文件夹：
   ScoreWeb/src/views/l1-homeBannerComponents/system/ 系统设置类的文件、个人考试结果查看及其它后期新加的功能。
3. 主要模块说明：
   - Home1
     src/views/t11-newCss/Home1.vue：主页；通过树结构的接口进行众多的权限判断。
   - kaoshiText2
     src/views/t11-newCss/ScoreWebComponents/kaoshiText2.vue：开始考试-弹窗(点击 header 中的考试按钮)。
   - l1-homeBanner
     src/views/t11-newCss/l1-homeBanner.vue：l1-homeBanner 是 Home1 的分身，在 watch 中，根据路由地址判断显示的内容-显示哪个组件。
   - j1-personalScore
     src/views/l1-homeBannerComponents/j1-personalScore.vue：个人考试结果查看。
   - 系统设置-超管，主页
     src/views/l1-homeBannerComponents/system/index.vue：系统设置-超管，主页；直接输入路由地址进入的。
   - i2-companySystem
     src/views/l1-homeBannerComponents/system/i2-companySystem.vue：系统设置-公司管理员，主页。
4. 新加考试(和初始逻辑不符合的考试)
   全局搜索 shiyan，以此为参考进行修改。

#### 常用地址

- 线上：https://www.remplat.com/jljcks/
- 考试服务线上：https://www.remplat.com/jljcks/ksfu/ksfuIndex
- 超管后台：地址栏直接输入进入
  如试卷上传 `/jljcks/system/examPaperUpload`（本地：`http://localhost:9506/jljcks/system/examPaperUpload`，线上：`https://www.remplat.com/jljcks/system/examPaperUpload`），或者直接输入 `https://www.remplat.com/jljcks/system` 进入系统设置-超管主页。
- api 接口文档
  zys：https://docs.apipost.net/docs/detail/43be475e7403000?target_id=3b91b38a700006
  jjs：https://docs.apipost.net/docs/detail/6c9e5a33e079000?target_id=4fda64ab7f055&locale=zh-cn

#### 已用扩展

- Todo Tree：TODO-现在修改、FIXME-未来修改、HACK-权宜之计、BUG。
- Fold on Open
  作用：打开文件后，自动折叠注释的特定区域；
  设置：Fold On Open: Targets 选择 AlIMarkerRegions。

#### 其它说明文档

```
Z-项目梳理/
├── 02-文件目录结构.md
├── 11-整体说明.md
├── 21-点击考试按钮.md
├── 22-权限说明(树结构的).md
├── 30-统计页面/
│   ├── 31-三级统计.md
│   ├── 32-考试列表与答卷详情.md
│   └── 33-统计页区块.md
├── 40-系统管理/
│   ├── 41-两套菜单.md
│   ├── 42-试卷.md
│   ├── 43-评价预警与关联字典.md
│   ├── 44-数据字典.md
│   ├── 45-上线管理.md
│   ├── 46-用户与考试组.md
│   └── 47-考试指数.md
├── 50-个人成绩/
│   └── 51-个人成绩.md
└── 60-未启用/
    └── 61-未启用.md

Z-需求梳理/
└── 20260826-考试录像.md
```
