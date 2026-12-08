```
npm install
npm run serve
npm run build--prod
运架梁-信创 2.0，箱梁运架管理，yjl
fnm use 16.13.1
```

#### 整体说明

1. 对之前的总结：
   属于杭州项目部较早开发的项目，大概 2022-03 开始开发；前端：xmj，sym、xpj；后端：杭州项目部的第一批后端人员，都走后的交接人是 zys；
   2023 年极少修改；
   2024-10-16，xpj 把代码从 SVN 迁移到 Git(ty 到杭州项目部后开始使用 Git，之前用 SVN)，之后前端-xpj；
   新增功能，2024-11-05 箱梁精准架设、2025-01-20 运架监控-新；
   2025-02-28 代码区分 1.0 和 2.0，1.0 是原始代码，2.0 是从原始代码复制过来的，之后 1.0 (箱梁精准架设-授权配置)基本就没有改过了，一直在修改 2.0 的代码，6/7/8 月份在断断续续的修改 bug、部署问题。
2. 2024-12-26，有领导到杭州进行安全检查工作，主要内容是汇报开发的项目，听领导刘部长说：这个项目属于十八个重点项目，但用的较少；
   2026(2025 年底) 年 因信创 2.0 改造，这个项目貌似又要大改了。

#### 代码说明

1. 各功能模块快速查看：
   扩展 Todo Tree 添加字段：XX、houtai。
2. 打包部署(总觉得貌似不用这么整了)：
   2.1 点击 prod(npm run build--prod) 打包，生产 dist 文件夹；
   2.2 在 dist 里新建 yjl 文件夹；
   2.3 把 dist 里原先的文件复制一份放入 yjl 文件夹里面——相当于 dist 里有 两份打包后的文件。
3. 后台管理系统(直接输入地址进入)：
   - 运维系统
     https://apps2.r93535.com/yjl/#/operationHome/empowerManagement
     箱梁运架管理运维系统：授权项目是否可使用 箱梁运架管理系统（运架梁系统）
   - 人员管理
     https://apps2.r93535.com/yjl/#/submain/managementSystem/personManagement
     箱梁运架管理系统：授权用户是什么角色
4. 接口文档
   - zys(仅，运架监控-新)
     https://docs.apipost.net/docs/detail/3d09f4e9ece0000?target_id=fad9874fc9025
   - roleId 角色说明
     1-架梁管理员，2-技术员，3-普通用户，4-审核员。

#### Git 提交记录

1. 路径：`Z-项目梳理/Git提交记录.md`（由 `post-commit` 钩子在每次提交后自动更新）。
2. 首次或换机后安装钩子：`npm run hooks:install`。
3. 手动刷新记录：`npm run commit-log`。

#### 已用扩展

1. Todo Tree：TODO-现在修改、FIXME-未来修改、HACK-权宜之计、BUG；
   要自己在扩展中添加的字段，XX-属于统计页面的书签类、houtai-属于后台管理系统的书签类。
2. Fold on Open：
   作用：打开文件后，自动折叠注释的特定区域；
   设置：Fold On Open: Targets 选择 AlIMarkerRegions。
