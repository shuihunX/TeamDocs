# abbrWebV2

> 更新日期：2026-08-04
> 综合展示（数字看板）前端主说明；细节见同级文件夹 `Z-项目梳理/`。

#### 技术栈与环境

- 技术栈：Vue 2 + Vue Router + Vuex + Element UI + ECharts 等
- Node：fnm use 16.13.1

```bash
npm install
npm run serve
npm run build
```

#### 整体说明

简称：综合展示(看板)，全称：(现在是包括多个项目(公司级页面/看板))；
最早的基础是，沪杭——hhhome——沪杭公司信息化管理平台，开发人员较多，后期慢慢新增了多个看板；
开始日期：2023-02；
前端：xmj、sym、xpj；后端：zhr、jjs、zys。

> 最开始的仓库是 http://192.168.31.203:3000/root/abbrWeb 因样式大调整改用新仓库 abbrWebV2；
> 基础代码是 mqy 那边的，会有较多未用的文件。

看板列表、接口、公共组件等：见 `Z-项目梳理/`（按主题拆成多份短文档，方便查阅）。

#### 代码说明

1. 开发顺序：
   1.1 简称：沪杭；路由地址：hhhome；全称(header 文字)：沪杭公司信息化管理平台；开始日期：2023-02；前端：较多。
   1.2 轨道；gdhome(旧)、gdindex(新)；CICO 浙江交投 交投大脑•总看板 轨道集团 铁路工程建设；sym。
   1.3 深江；sjhome；深江铁路信息化管理平台；2023-09；xmj-左、xpj-中、sym-右。
   1.4 昌九；cjhome；新建京港高铁九江至南昌段；2024-06；sym。
   1.5 瑞梅；meirhome；瑞梅铁路调度指挥中心；2024-11；xmj。
   1.6 皖赣公司级；wangan/company；皖赣铁路信息化平台；2025-02；xmj。
   1.7 南京枢纽；nanjingHome；南京枢纽指挥部信息化管理平台；2025-03；xpj。
   1.7 东南沿海；dnhome；东南沿海公司数字化看板；2025-03；sym。
2. 抽离公共组件：
   - src/zz-publicComponents/
     南京、东南看板开发时，抽离公共组件；
     组件文件夹内 包含示例图，组件代码顶部注释 包含参考源、api 名称、所需参数(对象格式)等数据。
3. 地图：
   - 图片式地图
     src/z1-nan-jing-shuniu/pngMap.vue，以南京为例：
     中间的地图，是一个图片背景，上面的线是一个一个点绘制的线；
     背景图产品给的、点的坐标数据是产品描的坐标，目前都是通过接口返回给前端的，数据都是固定的，理论上前端写死也可以。
4. 主要接口说明：

   - getIndex
     判断是哪个看板，返回路由地址。
     在 src/store/modules/app.js 中的 路由跳转(是哪个看板)设置的。

     ```
     "userName": "", // 用户的名称
     "addr": "/hhhome", // 用户的看板路由
     "ids": [] // 用户下的所有项目信息
     ```

   - getPageInfo
     看板顶部的名称，header 文字。

     ```
     "name": "新建京港高铁九江至南昌段",
     "bacimg": "新建京港高铁九江至南昌段", // 图片式地图的背景图片
     ```

   - queryCjMapShow
     地图中心点，地图是动态可缩放的才会用到。

     ```
     "zoom": 8.2, // 地图的缩放级别,用于定义地图的初始缩放
     "centerPoint": "[117.44985580444337,31.87591770309183,0]" // 地图中心点
     ```

   - getUserPriority
     priorityId：用户权限，4-普通用户、1-投资管理、2-新闻管理，还有其它；
     current：当前用户 工作平台菜单权限默认路由地址(注释位置：abbrWebV2/src/store/modules/app.js)。

#### 接口文档

- 昌九
  https://console-docs.apipost.cn/preview/5da0bbf874cd45df/7880de198f9258f4?target_id=001
- 东南
  https://docs.apipost.net/docs/detail/430607ebd001000?target_id=207a2596b91007

#### 已用扩展

1. Todo Tree：TODO-现在修改、FIXME-未来修改、HACK-权宜之计、BUG；
   要自己在扩展中添加以下字段，可快速查看各个项目；
   添加的字段 hhhome、sjhome、cjhome、meirhome、wangan/company。

#### 其它说明文档

```
Z-项目梳理/
├── 01-开发约定.md
├── 01-总体说明.md
├── 02-接口与路由.md
├── 03-公共组件与地图.md
└── 各看板截图/
    ├── 1-沪杭.png
    ├── 2-轨道(新).png
    ├── 3-深江.png
    ├── 4-昌九.png
    ├── 5-瑞梅.png
    ├── 6-皖赣(公司级).png
    └── 7-南京:东南.png
```
