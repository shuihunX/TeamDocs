# 获取项目质量统计信息(查询详情,通过日期)

**接口地址**：`/znjz/ibp-service/api/project-safe-quilty/quiltyByDate`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取项目质量统计信息，包括试验名称、标准见证率、试验次数、见证次数、见证率等

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |
| sectionId |  | query | false | integer(int64) | integer(int64) |
| startDate |  | query | true | string | string |
| endDate |  | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListProQualityStatisticsVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ProQualityStatisticsVo |
| └─ testName | 试验名称 | string | string |
| └─ standardRate | 标准见证率 (百分比)或者标准平行率 | number | number |
| └─ testCount | 试验次数 | integer(int32) | integer(int32) |
| └─ passCount | 见证次数或者平行次数 | integer(int32) | integer(int32) |
| └─ passRate | 见证率 (百分比) | number | number |
| └─ isSatisfied | 是否满足要求 (满足/不满足) | string | string |
| └─ statisticsDate | 统计日期 | string | string |
| └─ type | 类型 1-平行 2-见证 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "testName": "", // 试验名称
      "standardRate": 0, // 标准见证率 (百分比)或者标准平行率
      "testCount": 0, // 试验次数
      "passCount": 0, // 见证次数或者平行次数
      "passRate": 0, // 见证率 (百分比)
      "isSatisfied": "", // 是否满足要求 (满足/不满足)
      "statisticsDate": "", // 统计日期
      "type": 0 // 类型 1-平行 2-见证
    }
  ]
}
```

[返回目录](<../目录.md#tag-项目汇总-安质管理>)
