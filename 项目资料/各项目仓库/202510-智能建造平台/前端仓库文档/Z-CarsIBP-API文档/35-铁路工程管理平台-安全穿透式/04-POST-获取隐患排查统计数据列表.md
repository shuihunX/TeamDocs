# 获取隐患排查统计数据列表

**接口地址**：`/znjz/ibp-service/api/secure/penetration/hazard/statistics/list`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据路局 ID、类型和时间范围查询隐患排查统计数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 路局ID | body | false | string | string |
| type | 2 项目 3 标段 | body | false | string | string |
| startDate | 开始日期 | body | false | string | string |
| endDate | 结束日期 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListHazardStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | HazardStatisticsVO |
| └─ itemId | 项目 ID | string | string |
| └─ itemName | 项目名称 | string | string |
| └─ hazardCount | 隐患数量 | integer(int32) | integer(int32) |
| └─ rectificationCount | 整改数量 | integer(int32) | integer(int32) |
| └─ rectificationRate | 整改率 | number(double) | number(double) |
| └─ seriousCount | 严重隐患数量 | integer(int32) | integer(int32) |
| └─ seriousRectificationCount | 严重隐患整改数量 | integer(int32) | integer(int32) |
| └─ seriousRectificationRate | 严重隐患整改率 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "itemId": "", // 项目 ID
      "itemName": "", // 项目名称
      "hazardCount": 0, // 隐患数量
      "rectificationCount": 0, // 整改数量
      "rectificationRate": 0, // 整改率
      "seriousCount": 0, // 严重隐患数量
      "seriousRectificationCount": 0, // 严重隐患整改数量
      "seriousRectificationRate": 0 // 严重隐患整改率
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-安全穿透式>)
