# 获取网格统计信息列表

**接口地址**：`/znjz/ibp-service/api/secure/penetration/grid/statistics/list`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据项目 ID、标段 ID 等条件查询网格统计信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| railwayId | 路局ID | body | false | string | string |
| constructionUnitId | 建设单位ID | body | false | string | string |
| projectId | 项目ID | body | false | string | string |
| segmentId | 标段ID | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultGridStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 网格统计信息 | GridStatisticsVO | GridStatisticsVO |
| └─ id | ID | integer(int64) | integer(int64) |
| └─ jsUnitNum | 作业单元数量 | integer(int32) | integer(int32) |
| └─ projectNum | 项目数量 | integer(int32) | integer(int32) |
| └─ sgSegmentNum | 施工标段数量 | integer(int32) | integer(int32) |
| └─ xxhSegmentNum | 启用信息化数量 | integer(int32) | integer(int32) |
| └─ notXxhSegmentNum | 未启用信息化数量 | integer(int32) | integer(int32) |
| └─ gridNum | 总网格数量 | integer(int32) | integer(int32) |
| └─ approvedGridNum | 已启用网格数量 | integer(int32) | integer(int32) |
| └─ ztGridNum | 主体网格数量 | integer(int32) | integer(int32) |
| └─ ljGridNum | 临建网格数量 | integer(int32) | integer(int32) |
| └─ sgGridNum | 今日施工网格数量 | integer(int32) | integer(int32) |
| └─ ajbNum | 安全宝数量 | integer(int32) | integer(int32) |
| └─ safetyWorkerNum | 安全务工人员数量 | integer(int32) | integer(int32) |
| └─ ajzwWorkerNum | 安全正挖务工人员数量 | integer(int32) | integer(int32) |
| └─ ljMajorGridNum | 路基重大网格数量 | integer(int32) | integer(int32) |
| └─ qlMajorGridNum | 桥梁重大网格数量 | integer(int32) | integer(int32) |
| └─ sdMajorGridNum | 隧道重大网格数量 | integer(int32) | integer(int32) |
| └─ otherMajorGridNum | 其他重大网格数量 | integer(int32) | integer(int32) |
| └─ processControlNum | 过程控制数量 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 网格统计信息
    "id": 0, // ID
    "jsUnitNum": 0, // 作业单元数量
    "projectNum": 0, // 项目数量
    "sgSegmentNum": 0, // 施工标段数量
    "xxhSegmentNum": 0, // 启用信息化数量
    "notXxhSegmentNum": 0, // 未启用信息化数量
    "gridNum": 0, // 总网格数量
    "approvedGridNum": 0, // 已启用网格数量
    "ztGridNum": 0, // 主体网格数量
    "ljGridNum": 0, // 临建网格数量
    "sgGridNum": 0, // 今日施工网格数量
    "ajbNum": 0, // 安全宝数量
    "safetyWorkerNum": 0, // 安全务工人员数量
    "ajzwWorkerNum": 0, // 安全正挖务工人员数量
    "ljMajorGridNum": 0, // 路基重大网格数量
    "qlMajorGridNum": 0, // 桥梁重大网格数量
    "sdMajorGridNum": 0, // 隧道重大网格数量
    "otherMajorGridNum": 0, // 其他重大网格数量
    "processControlNum": 0 // 过程控制数量
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-安全穿透式>)
