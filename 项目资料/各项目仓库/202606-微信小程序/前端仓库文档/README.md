# uni-app-weixin

> 更新日期：2026-11-04

## 目录

- [技术栈与环境](#技术栈与环境)
- [整体说明](#整体说明)
- [常用地址](#常用地址)
- [发布流程](#发布流程)
- [微信开发者工具](#微信开发者工具)
- [小程序二维码获取](#小程序二维码获取)
- [其它说明文档](#其它说明文档)
- [嵌套H5页面 的模块](#嵌套h5页面-的模块)
- [服务号菜单账号绑定](#服务号菜单账号绑定)

---

#### 技术栈与环境

- 技术栈：uni-app + Vue 3 + TypeScript + Vite
- UI 库：uview-plus 3.0，[uview-plus 3.0 文档](https://uview-plus.jiangruyi.com/components/button.html)
- Node：fnm use 22
- uni-app-weixin 仓库：git clone http://192.168.3.203:3000/root/uni-app-weixin.git
- Cars-BIM-Web 仓库：git clone http://192.168.3.203:3000/root/Cars-BIM-Web.git

```bash
npm i
npm run dev:mp-weixin    # 开发模式，支持热更新，输出目录为 dist/dev/mp-weixin
npm run build:mp-weixin  # 生产打包，用于发版，输出目录为 dist/build/mp-weixin
```

#### 整体说明

- 以 web 端项目 Cars-BIM-Web 为基础（页面、数据），开发微信小程序 REM工程智能建造，2026-06 开始；框架由 xpj 起，根本写法以 Cars-BIM-Web 为准（如接口路径、密码加密）。
- 前端：xpj、zmw；后端：jjs；总负责人：ty。
- 推荐优先查看 `Z-项目梳理/02-文件目录结构.md`。

#### 常用地址

- api 接口文档
  - 见 web 端项目 Cars-BIM-Web 的 README：http://192.168.3.203:3000/root/Cars-BIM-Web/src/main/README.md
  - 为小程序开发的，http://192.168.3.208:9002/ibp-safety-service/doc.html#/home
    密码可问：zmw、zmj、xpj
- 微信公众平台
  - https://mp.weixin.qq.com/
  - 开发管理-开发设置：服务器域名，需添加 `https://www.remplat.com`（小程序强制 HTTPS）。
- 微信小程序「开发者助手」
  - 可在手机端进行操作，比如：版本查看(查看体验版)、发布上线等。
- 微信官方文档
  - https://developers.weixin.qq.com/miniprogram/dev/framework/
- 微信开放社区的问答页面
  - https://developers.weixin.qq.com/community/ai/aiChat?blocktype=1

#### 发布流程

1. 执行 `npm run build:mp-weixin`，输出目录为 `dist/build/mp-weixin`
2. 打开「微信开发者工具」，导入该输出目录
3. 点击「微信开发者工具」右上角「上传」按钮，填写版本号和项目备注(备注可选填)
4. 登录「微信公众平台」，进入「版本管理」，将刚上传的版本提交审核
5. 审核通过后，需管理员在「微信公众平台」手动点击发布上线；管理员可用 微信小程序「开发者助手」小程序处理审核、发布等操作

#### 微信开发者工具

- 代码质量
  - 请注意【代码质量-扫描】功能，检查代码是否符合规范，并修复问题，比如：png 图片不能过大。
- 体验版
  - 想直接在自己的手机中查看实际效果 或者 让同事查看效果，配了服务器域名：可直接发布体验版，即，上传 npm run build:mp-weixin 包 进行查看，不提交审核；
  - 未配域名：上传 npm run dev:mp-weixin 包 进行查看，要求：手机和电脑连接同一个WiFi。
- 开发调试
  - 开启 Audits 功能，检查页面性能。

#### 小程序二维码获取

- 线上(正式)版
  - 手机方便：微信小程序「开发者助手」→ 选择当前小程序 → 我的小程序码
- 体验版本
  - 微信公众平台 https://mp.weixin.qq.com/ → 登录已被管理员加入到项目中的微信号 → 选择当前小程序 → 管理-版本管理 → 开发版本-版本号处有二维码

#### 其它说明文档

```
Z-接口说明/
├── mockData/
└── 接口文档/
    ├── 1-小程序登入接口.md
    ├── 交接班-接口说明.md
    ├── 查询微信绑定关系.md
    ├── 绑定微信和平台账号.md
    ├── 大机三级维保-App接口.md
    └── 首页-进度管理_工序写实-第二版.md

Z-项目梳理/
├── 01-开发约定.md
├── 02-文件目录结构.md
├── 03-自动切换Node版本.md
├── 03-工序报验-隧道关键工序验收标准梳理.md
├── 11-标段和项目用户权限改造.md
├── 11-登录页面-逻辑梳理1.0.MD
├── 11-登录页面-逻辑梳理2.0.MD
├── 12-应用中心的菜单配置.md
├── 22-交接班模块逻辑梳理.md
├── 23-大机三级维保逻辑梳理.md
└── 91-线上发版记录.md
```

#### 嵌套H5页面 的模块

- 应用中心-掌子面稳定性评价

#### 服务号菜单账号绑定

是一个HTML页面，用于服务号菜单账号绑定，见 Cars-BIM-Web/Z-服务号菜单账号绑定 文件夹。
