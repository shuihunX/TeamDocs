# 大机三级维保 App 接口文档

- **发送人**：陈熊杰
- **接收人**：xpj
- **首次收到日期**：2026-09-16
- **使用位置**：应用中心-大机三级维保，src/subpackage/outerItemMachineWbgl/i_wbgl.vue
- **使用方法**：经过智能建造平台后端转发了，且转发端不对接口做任何处理仅处理鉴权，即接口字段以陈熊杰的为主；转发后的接口文档地址，示例，[大机三级维保 App 接口-维保首页](http://192.168.3.137:9002/ibp-service/doc.html#/%E6%99%BA%E8%83%BD%E5%BB%BA%E9%80%A0%E5%B9%B3%E5%8F%B0%E6%8E%A5%E5%8F%A3%E6%96%87%E6%A1%A3/%E5%A4%A7%E6%9C%BA%E4%B8%89%E7%BA%A7%E7%BB%B4%E4%BF%9D%20App%20%E6%8E%A5%E5%8F%A3/getHome)

> 依据 `docs/大机三级维保` Axure 原型（首页 / 发起维保 / 维保记录 / 维保详情）。
> **提供给 2.0 / 平台**：`projectId` / `sectionId` / `siteId` **短 BACKBONE 主键、长 2.0 来源 ID 都收**。
> 数据落在现有表 `T_Z1_BASE_ORDER`（与 PC 维修记录同一套工单），不直接复用 PC 的 `/api/z1sbgl/base-order`。
> **本文档描述待提供的 App 接口**；当前仓库尚未实现这些路径。

---

## 1. 原型对照：需要哪些接口

| 原型页面                  | 界面要素                                                                 | 需要的接口                                    |
| ------------------------- | ------------------------------------------------------------------------ | --------------------------------------------- |
| 首页                      | 维保记录 / 一级保养 / 二级维修 / 三级专业修 数量                         | **首页统计**                                  |
| 首页                      | 最新维保记录 + 查看更多                                                  | **记录分页**（首页 `maxResultCount` 取 3～5） |
| 首页 / 记录               | 维保中卡片「完成确认」                                                   | **完成维保**                                  |
| 首页                      | 扫码添加 / 手动添加                                                      | **扫码识别设备**、**设备候选**、**基地下拉**  |
| 发起维保                  | 标段 / 工点 / 设备 / 编号 / 等级 / 基地 / 开始时间 / 维修内容 / 发起提交 | **创建设备回填** + **发起维保**               |
| 维保记录                  | 时间筛选、一级/二级/三级 Tab 及数量                                      | **记录分页**（带筛选）+ **首页统计可复用**    |
| 维保详情（维保中 / 完成） | 基础信息 + 维保信息                                                      | **维保详情**                                  |

页面跳转、关闭弹层、查看更多由前端路由处理，不单独提供接口。

---

## 2. 通用约定

| 项           | 约定                                                                                                                                           |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 服务根路径   | `https://www.remplat.com/znjz/sbgl-service`                                                                                                    |
| 接口前缀     | `/api/z1sbgl/app/maintenance`                                                                                                                  |
| 完整示例     | `https://www.remplat.com/znjz/sbgl-service/api/z1sbgl/app/maintenance/home`                                                                    |
| Content-Type | `application/json;charset=utf-8`                                                                                                               |
| 鉴权         | 已登录（与现有 Z1 接口相同会话）；**不使用** PC 权限码 `wxgd:`                                                                                 |
| 组织 ID      | `projectId` / `sectionId` / `siteId`：**字符串**，BACKBONE 短主键或 2.0 长来源 ID（见下节）                                                    |
| ID           | 工单 `id`、基地 `baseId`、组织 ID、人员 `personId` 一律 **字符串**。长 ID 当 JS `number` 会把末两位收成 `00`（超过 `Number.MAX_SAFE_INTEGER`） |
| 时间         | `yyyy-MM-dd HH:mm:ss`；日期 `yyyy-MM-dd`                                                                                                       |
| 分页         | `skipCount`（默认 0）、`maxResultCount`（默认 20，最大 100）                                                                                   |
| 分页出参     | `{ "totalCount": 0, "items": [] }`                                                                                                             |
| 错误         | HTTP 4xx/5xx + 文案；业务校验失败用 `400`                                                                                                      |

未删除、未取消的工单才进入 App。草稿（`status=0`）App 不展示：发起提交后直接进入「维保中」。

### 2.1 组织 ID（双口径）

`projectId` / `sectionId` / `siteId` **两种都合法**：

| 形态 | 例子                            | 来源     |
| ---- | ------------------------------- | -------- |
| 短   | `12345`（能落进整数的平台主键） | BACKBONE |
| 长   | 雪花/CARS `sourceId`            | 2.0      |

同时传标段和工点时，以工点为准。

**必须当字符串用**（JSON 加引号，查询参数原样拼接）。不要 `Number(id)`、不要当 JSON 数字。JS 安全整数只到 `9007199254740991`，19 位来源 ID / 雪花 ID 会把末两位收成 `00`。服务端出参已按字符串返回；入参即使误传 JSON 数字也会按原文解析，但请求发出前若已被 JS 截断则无法还原。

**解析后再查库**（台账存的是来源 ID）：

1. 先按 **2.0 来源 ID** 反查平台组织；命中则用来源 ID 查库。
2. 未命中、且能当成短主键 → 按 **BACKBONE** 查，取出 `sourceId` 再查库。
3. 仍未命中：入参不像短主键时，**原样当来源 ID** 去台账比（未同步 CARS 的组织不直接空）。
4. 短主键也解析不到 → 该条件当无数据，不要 `400` 把整页打挂。

不要只用 `Z1BackboneOrgSourceIdMappingService`（它拒绝长来源 ID）。做法对齐现网 `operation-detail`、定位轨迹：BACKBONE 或存库 ID 均可，映射不到则原样当存库 ID。

**出参两边都回**，调用方不用再转：

| 字段                                                         | 含义                                                                           |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `projectId` / `sectionId` / `siteId`                         | 2.0 长来源 ID（与 `PROJECTINFOID` / `PROJECTSECTIONID` / 工点 `SITE_ID` 一致） |
| `projectBackboneId` / `sectionBackboneId` / `siteBackboneId` | BACKBONE 短主键；反查不到则 `null`                                             |

---

---

## 3. 字典

### 3.1 维保等级 `maintenanceLevel`

与库字段 `T_Z1_BASE_ORDER.MAINTENANCE_LEVEL` 一致。App 展示名按原型：

| 值  | 后端注释（PC） | App 展示       |
| --- | -------------- | -------------- |
| `1` | 一级保养       | 一级保养       |
| `2` | 二级维修       | 二级维修       |
| `3` | 三级大修       | **三级专业修** |

### 3.2 工单状态 `status`

| 值  | 含义   | App 展示 |
| --- | ------ | -------- |
| `1` | 进行中 | 维保中   |
| `2` | 已完成 | 维保完成 |

`0` 草稿、`3` 已取消：App 不出现。

### 3.3 工单类型 `orderType`

沿用现网写入规则：App 发起的记录 `orderType=2`**（维修）**，与 PC 维修记录同一口径。调用方不必传。

### 3.4 维保基地

| 等级       | 基地                                                          |
| ---------- | ------------------------------------------------------------- |
| 一级保养   | 可选                                                          |
| 二级维修   | **必填**，候选为该设备所属标段可服务的快修基地                |
| 三级专业修 | **不传** `baseId`；展示固定文案「厂家维修基地」（与 PC 一致） |

---

## 4. 接口清单

| #   | Method | Path                                                | 用途                         | 原型                   |
| --- | ------ | --------------------------------------------------- | ---------------------------- | ---------------------- |
| 1   | GET    | `/api/z1sbgl/app/maintenance/home`                  | 四级数量 + 最新几条          | 首页                   |
| 2   | GET    | `/api/z1sbgl/app/maintenance/records`               | 记录分页（时间、等级、状态） | 维保记录、首页查看更多 |
| 3   | GET    | `/api/z1sbgl/app/maintenance/records/{id}`          | 详情                         | 维保详情               |
| 4   | POST   | `/api/z1sbgl/app/maintenance/records`               | 发起维保                     | 发起维保「发起提交」   |
| 5   | PUT    | `/api/z1sbgl/app/maintenance/records/{id}/complete` | 完成确认                     | 卡片「完成确认」       |
| 6   | GET    | `/api/z1sbgl/app/maintenance/equipments/scan`       | 扫码识别设备                 | 扫码添加               |
| 7   | GET    | `/api/z1sbgl/app/maintenance/equipments`            | 按标段/工点选设备            | 手动添加               |
| 8   | GET    | `/api/z1sbgl/app/maintenance/bases`                 | 维保基地下拉                 | 发起维保「维保基地」   |

标段 / 工点树由调用方自己带；本服务不提供组织树，入参按 §2.1 双口径收。

---

## 5. 公共结构

### 5.1 列表卡片 `MaintenanceRecordCard`

首页「最新维保记录」、记录列表共用。

| 字段                   | 类型     | 说明                                         | 原型位置                |
| ---------------------- | -------- | -------------------------------------------- | ----------------------- |
| `id`                   | string   | 工单 ID                                      | 点进详情                |
| `orderNo`              | string   | 维保单号，如 `Z1SO20260907095347`            | 卡片左下                |
| `status`               | int      | `1` / `2`                                    |                         |
| `statusName`           | string   | `维保中` / `维保完成`                        | 卡片角标                |
| `maintenanceLevel`     | int      | `1` / `2` / `3`                              |                         |
| `maintenanceLevelName` | string   | `一级保养` / `二级维修` / `三级专业修`       | 卡片标签                |
| `equipmentId`          | string   | 设备主键                                     |                         |
| `equipmentType`        | string   | 机械名称，如 `凿岩台车`                      | 卡片标题                |
| `equipmentCode`        | string   | 设备编号，如 `CGGT-XG-01-009`                | 标题旁                  |
| `baseId`               | string   | 基地 ID；三级为空                            |                         |
| `baseName`             | string   | 基地名；三级为 `厂家维修基地`                | 卡片副标题              |
| `content`              | string   | 维修/维保内容                                | 卡片描述                |
| `startTime`            | datetime | 开始时间                                     | 维保中：`维保开始时间`  |
| `endTime`              | datetime | 结束时间；维保中为空                         | 完成后：`维保时间` 右端 |
| `nextMaintenanceDate`  | date     | 下次维保日；未完成或无法推算为空             | 完成后：`下次维保时间`  |
| `canComplete`          | boolean  | `status=1` 时为 `true`，用于展示「完成确认」 |                         |

维保中卡片时间区只展示开始时间；完成卡片展示 `startTime`～`endTime` 区间，以及下次维保日。

### 5.2 详情 `MaintenanceRecordDetail`

在卡片字段基础上增加：

| 字段                | 类型   | 说明                                  | 原型位置 |
| ------------------- | ------ | ------------------------------------- | -------- |
| `projectId`         | string | 2.0 项目长来源 ID                     |          |
| `projectBackboneId` | string | BACKBONE 项目主键；反查不到为空       |          |
| `sectionId`         | string | 2.0 标段长来源 ID                     |          |
| `sectionBackboneId` | string | BACKBONE 标段主键；反查不到为空       |          |
| `sectionName`       | string | 如 `中铁二局CGJXZQ-1标`               | 所属标段 |
| `siteId`            | string | 2.0 工点长来源 ID                     |          |
| `siteBackboneId`    | string | BACKBONE 工点主键；反查不到为空       |          |
| `siteName`          | string | 如 `石村隧道出口`                     | 工点名称 |
| `equipmentName`     | string | 设备名称（可与 `equipmentType` 相同） | 维保设备 |
| `initiatorName`     | string | 发起人（工单创建人）姓名              | 发起人   |
| `completerName`     | string | 完成人姓名；维保中为空                | 完成确认 |

> 工单表当前 **没有** `siteId` **列**。详情里的标段/工点 ID、名称按设备台账回填（`PROJECTSECTIONID`、当前工点来源 ID、名称）。若以后要做历史快照，再加列，本次不改表。

---

## 6. 接口详情

### 6.1 GET `/api/z1sbgl/app/maintenance/home`

**业务：** 首页一次拉齐数量和最新记录。

完整 URL：`https://www.remplat.com/znjz/sbgl-service/api/z1sbgl/app/maintenance/home`

**查询参数：**

| 参数        | 类型   | 必填 | 说明                            |
| ----------- | ------ | ---- | ------------------------------- |
| `projectId` | string | 否   | BACKBONE 短主键或 2.0 长来源 ID |
| `sectionId` | string | 否   | 同上                            |
| `siteId`    | string | 否   | 同上；与标段同时传时以工点为准  |

至少传项目、标段、工点之一。入参按 §2.1 解析后再查库。

**响应：**

```json
{
  "totalCount": 14,
  "inProgressCount": 3,
  "completedCount": 11,
  "firstCount": 11,
  "secondCount": 2,
  "thirdCount": 1,
  "latestRecords": []
}
```

| 字段                                        | 说明                                                 |
| ------------------------------------------- | ---------------------------------------------------- |
| `totalCount`                                | 维保记录数 = 一+二+三级（未取消、未删除）            |
| `inProgressCount`                           | 维保中条数                                           |
| `completedCount`                            | 已完成条数                                           |
| `firstCount` / `secondCount` / `thirdCount` | 对应等级数量                                         |
| `latestRecords`                             | `MaintenanceRecordCard[]`，按开始时间倒序，最多 5 条 |

统计与列表口径一致：含维保中、维保完成，不含草稿/取消。

---

### 6.2 GET `/api/z1sbgl/app/maintenance/records`

**业务：** 维保记录列表；首页「查看更多」同一接口。

**查询参数：**

| 参数               | 类型          | 必填 | 说明                                                                                |
| ------------------ | ------------- | ---- | ----------------------------------------------------------------------------------- |
| `projectId`        | string        | 否   | BACKBONE 短主键或 2.0 长来源 ID                                                     |
| `sectionId`        | string        | 否   | 同上                                                                                |
| `siteId`           | string        | 否   | 同上；与标段同时传时以工点为准                                                      |
| `maintenanceLevel` | int           | 否   | `1`/`2`/`3`；不传=全部（对应 Tab「全部」时也可不传，用 `home` 的三个 count 填 Tab） |
| `status`           | int           | 否   | `1` 维保中 / `2` 维保完成；不传=全部。首页「维保中记录」传 `1`                      |
| `startTimeFrom`    | datetime/date | 否   | 开始时间起（含），时间筛选                                                          |
| `startTimeTo`      | datetime/date | 否   | 开始时间止（含）                                                                    |
| `skipCount`        | int           | 否   | 默认 0                                                                              |
| `maxResultCount`   | int           | 否   | 默认 20                                                                             |

仅传日期时按当天 `00:00:00`～`23:59:59`。

**响应：**

```json
{
  "totalCount": 14,
  "inProgressCount": 3,
  "completedCount": 11,
  "firstCount": 11,
  "secondCount": 2,
  "thirdCount": 1,
  "items": []
}
```

`firstCount` / `inProgressCount` 等按 **当前时间筛选** 统计；不受互斥的 `maintenanceLevel` / `status` 影响，供顶部统计使用。`items` 受当前选中的等级或状态过滤。排序：维保中在前，再按 `startTime` 倒序。

| 字段                                        | 说明               |
| ------------------------------------------- | ------------------ |
| `totalCount`                                | 维保记录总数       |
| `inProgressCount`                           | 维保中条数         |
| `completedCount`                            | 已完成条数         |
| `firstCount` / `secondCount` / `thirdCount` | 一 / 二 / 三级数量 |

---

### 6.3 GET `/api/z1sbgl/app/maintenance/records/{id}`

**业务：** 维保中 / 维保完成共用一个详情；前端按 `status` 切换展示。

**路径参数：** `id` 工单 ID。

**响应：** `MaintenanceRecordDetail`

维保中不返回有效 `endTime`、`nextMaintenanceDate`，`completerName` 为空。
维保完成返回 `endTime`、`nextMaintenanceDate`（有则展示「结束时间」「下次维保时间」），以及完成人 `completerName`。
发起人 `initiatorName` 为工单创建人，维保中、维保完成都返回。

不存在或已取消：`404`。

---

### 6.4 POST `/api/z1sbgl/app/maintenance/records`

**业务：** 发起维保。提交后状态为 **维保中**（`status=1`），单号服务端生成（规则与现网 `Z1SO`+时间戳一致）。

**请求体：**

```json
{
  "equipmentId": "设备主键",
  "maintenanceLevel": 2,
  "baseId": "基地ID，二级必填",
  "startTime": "2026-09-11 11:21:00",
  "content": "设备日常保养，清洁、紧固、调整、润滑。"
}
```

| 字段               | 必填   | 说明                                         |
| ------------------ | ------ | -------------------------------------------- |
| `equipmentId`      | 是     | 来自扫码或设备列表                           |
| `maintenanceLevel` | 是     | `1`/`2`/`3`                                  |
| `baseId`           | 二级是 | 一级可选；三级禁止传（传了服务端清空）       |
| `startTime`        | 否     | 默认当前时间                                 |
| `content`          | 否     | 对应「请填写维修内容」；建议必填，空则 `400` |

标段、工点、设备名称、设备编号 **不要客户端手填**：服务端按 `equipmentId` 从台账写入工单的 `projectId`/`sectionId`（存 CARS 来源 ID，与 2.0 一致）。

**校验：**

- 设备不存在 / 无权限：`400` 或 `404`
- 二级未选基地：`400`「二级维修记录必须选择维修基地」
- 二级基地类型须为快修（与 PC `maintenanceType` 校验一致）
- 同一设备已有「维保中」工单：`400`「该设备已有进行中的维保」（建议；若产品允许并行再放开）

**响应：** `MaintenanceRecordDetail`（刚创建的维保中记录）

---

### 6.5 PUT `/api/z1sbgl/app/maintenance/records/{id}/complete`

**业务：** 卡片「完成确认」。原型无结束时间表单。

**请求体：** 可空 `{}`。

```json
{
  "endTime": "2026-09-11 18:23:00",
  "nextMaintenanceDate": "2026-09-18"
}
```

| 字段                  | 必填 | 说明                                                                           |
| --------------------- | ---- | ------------------------------------------------------------------------------ |
| `endTime`             | 否   | 默认当前时间；不得早于 `startTime`、不得晚于当前                               |
| `nextMaintenanceDate` | 否   | 不传则按设备自然日维保周期推算（与台账「下次维保日期」同一算法）；无周期则为空 |

仅 `status=1` 可完成，否则 `400`。

完成后：`status=2`，写 `endTime`，必要时写 `nextMaintenanceDate`，并按现网规则计算工时。App **不传配件、不做出库**（现场完成确认无配件录入）。

**响应：** `MaintenanceRecordDetail`

---

### 6.6 GET `/api/z1sbgl/app/maintenance/equipments/scan`

**业务：** 扫码添加。二维码内容按现网设备码解析。

**查询参数：**

| 参数   | 必填 | 说明                                                                                      |
| ------ | ---- | ----------------------------------------------------------------------------------------- |
| `code` | 是   | 扫码原文。依次尝试：设备编号 `equipmentCode`、序列号 `serialCode`、设备主键 `equipmentId` |

**响应：** 设备回填对象（与手动选设备相同）：

```json
{
  "equipmentId": "...",
  "equipmentType": "凿岩台车",
  "equipmentCode": "CGGT-XG-01-009",
  "projectId": "...",
  "projectBackboneId": "...",
  "sectionId": "...",
  "sectionBackboneId": "...",
  "sectionName": "中铁二局CGJXZQ-1标",
  "siteId": "...",
  "siteBackboneId": "...",
  "siteName": "石村隧道出口"
}
```

未找到：`404`「未识别到设备」。无权限：`403`。

识别成功后前端进入「发起维保」，基础信息只读展示，用户只填维保信息。

---

### 6.7 GET `/api/z1sbgl/app/maintenance/equipments`

**业务：** 手动添加时选「维保设备」。

**查询参数：**

| 参数                           | 必填 | 说明                            |
| ------------------------------ | ---- | ------------------------------- |
| `projectId`                    | 否   | BACKBONE 短主键或 2.0 长来源 ID |
| `sectionId`                    | 否   | 同上                            |
| `siteId`                       | 否   | 同上；与标段同时传时以工点为准  |
| `keyword`                      | 否   | 名称或编号模糊                  |
| `skipCount` / `maxResultCount` | 否   | 分页                            |

范围按传入组织过滤大机台账（§2.1 双口径）。

**响应：** `{ "totalCount": 0, "items": [ 设备回填对象 ] }`

选中后基础信息（标段、工点、设备、编号）全部带出，「设备编号」只读。

---

### 6.8 GET `/api/z1sbgl/app/maintenance/bases`

**业务：** 发起维保「维保基地」下拉。

**查询参数：**

| 参数               | 必填 | 说明                            |
| ------------------ | ---- | ------------------------------- |
| `sectionId`        | 是   | BACKBONE 短主键或 2.0 长来源 ID |
| `maintenanceLevel` | 是   | `1`/`2`/`3`                     |

- `maintenanceLevel=3`：返回空列表；前端展示「厂家维修基地」，不请求或忽略结果。
- `maintenanceLevel=2`：该标段可服务的快修基地。`sectionId` 按 §2.1 解析成来源 ID 后再查。
- `maintenanceLevel=1`：同标段可服务基地；允许不选。

**响应：**

```json
[
  {
    "baseId": "...",
    "baseName": "长赣铁路CGJXZQ-1标大机维保车间(石村)",
    "maintenanceType": 1,
    "address": null
  }
]
```

---

## 7. 前端页面怎么调

### 7.1 首页

1. `GET /home?projectId=&sectionId=&siteId=`（短 BACKBONE 或长来源 ID 均可）
2. 展示数量、最新卡片
3. 「查看更多」→ 记录页
4. 「完成确认」→ `PUT .../complete`
5. 「扫码添加」→ 扫码 → `GET .../equipments/scan?code=` → 发起维保
6. 「手动添加」→ 选标段/工点/设备 → 发起维保

### 7.2 发起维保

1. 基础信息只读（来自扫码或设备列表）
2. 选维保等级 → `GET .../bases?sectionId=&maintenanceLevel=` 刷基地
3. 选开始时间、填维修内容
4. 「发起提交」→ `POST .../records` → 回首页或详情（维保中）

### 7.3 维保记录

1. `GET .../records?projectId=&sectionId=&siteId=`（时间筛选变化时重拉；首页「维保中记录」带 `status=1`）
2. 切 Tab 带 `maintenanceLevel` 或 `status`（二者互斥）
3. 点卡片 → 详情；维保中可点「完成确认」

### 7.4 维保详情

1. `GET .../records/{id}`
2. `status=1`：展示开始时间、维保中、发起人；不展示结束/下次维保/完成人
3. `status=2`：展示结束时间、下次维保时间、维保完成、发起人、完成人

---
