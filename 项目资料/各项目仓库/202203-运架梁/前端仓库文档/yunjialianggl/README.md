```
npm install
npm run serve
npm run build
运架梁 1.0，箱梁运架管理系统，yjl；分支 yjl-1.0
fnm use 16.13.1
```

#### 代码
箱梁运架管理系统，未信创改造之前的——旧版。
git clone http://192.168.3.203:3000/root/yunjialianggl.git ，分支yjl
（2025-02-28，从原先的 git clone http://192.168.3.203:3000/root/yunjialianggl.git 【隐藏：运架监控、箱梁精准架设（2024-12-09）】提交记录，新建分支 yjl-1.0，切回到旧版）。

#### node
fnm use 16.13.1

#### 打包部署
1.先去 src/router/index.js 中，去掉开发时的测试登录——login路由；
2.直接点击prod打包，生产dist文件夹，npm run build--prod；
3.在dist里新建 yjlgl 文件夹；
4.把dist里原先的文件复制一份放入yjlgl文件夹里面——相当于dist里有 两份打包后的文件。

#### 后台管理系统
##### 运维系统
https://apps.r93535.com/yjlgl/operationHome
箱梁运架管理运维系统：授权项目是否可使用 箱梁运架管理系统（运架梁系统）
##### 人员管理
https://apps.r93535.com/yjlgl/submain/managementSystem/personManagement
箱梁运架管理系统：授权用户是什么角色

#### 已用扩展
Todo Tree：TODO-现在修改、FIXME-未来修改、HACK-权宜之计、BUG；
Better Comments：高亮注释，方便看各个功能的代码。
