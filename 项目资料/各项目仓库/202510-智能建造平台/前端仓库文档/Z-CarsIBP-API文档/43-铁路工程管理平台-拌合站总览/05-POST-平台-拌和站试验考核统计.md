# 平台-拌和站试验考核统计

**接口地址**：`/znjz/ibp-service/api/mixing/mixExperimentalStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-拌和站试验考核统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| startTime | 开始时间 | body | false | string(date-time) | string(date-time) |
| endTime | 结束时间 | body | false | string(date-time) | string(date-time) |
| projectId | 项目ID | body | true | string | string |
| sectionId | 标段ID | body | false | string | string |
| type | 试验类型 1.平行 2.见证 | body | false | integer(int32) | integer(int32) |
| experimentalTypeId | 试验类型ID | body | false | string | string |
| experimentalName | 试验名称 | body | false | string | string |
| experimentalType | 试验类型 | body | false | string | string |
| isSatisfied | 是否满足 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListMixExperimentalStatsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | MixExperimentalStatsVO |
| └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ materialDetailList |  | array | MaterialDetail |
| │ └─ experimentalName | 试验名称 | string | string |
| │ └─ experimentalNum | 试验总次数 | integer(int32) | integer(int32) |
| │ └─ type | 试验类型(1-平行,2-见证) | integer(int32) | integer(int32) |
| │ └─ testNum | 平行/见证次数 | integer(int32) | integer(int32) |
| │ └─ testRate | 平行/见证比率 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "sectionId": 0, // 标段ID
      "projectId": 0, // 项目ID
      "sectionName": "", // 标段名称
      "materialDetailList": [
        {
          "experimentalName": "", // 试验名称
          "experimentalNum": 0, // 试验总次数
          "type": 0, // 试验类型(1-平行,2-见证)
          "testNum": 0, // 平行/见证次数
          "testRate": 0 // 平行/见证比率
        }
      ]
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站总览>)
