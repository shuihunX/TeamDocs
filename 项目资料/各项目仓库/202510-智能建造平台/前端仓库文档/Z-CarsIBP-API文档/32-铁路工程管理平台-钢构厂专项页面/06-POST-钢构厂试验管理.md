# 钢构厂试验管理

**接口地址**：`/znjz/ibp-service/api/ssf/special/qualityStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：钢构厂所属项目或标段的试验统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |
| sectionAreaCode | 钢构厂工区编码，不传时统计项目或标段下全部钢构厂 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSsfQualityStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 钢构厂试验管理统计信息 | SsfQualityStatisticsVO | SsfQualityStatisticsVO |
| └─ qualificationRate | 试验合格率，百分比 | number(double) | number(double) |
| └─ qualifiedTestCount | 试验通过次数 | integer(int32) | integer(int32) |
| └─ totalTestCount | 试验总次数 | integer(int32) | integer(int32) |
| └─ witnessCount | 见证次数 | integer(int32) | integer(int32) |
| └─ standardWitnessRate | 见证率标准，百分比 | number(double) | number(double) |
| └─ witnessRate | 实际见证率，百分比 | number(double) | number(double) |
| └─ witnessStatus | 见证率是否满足标准 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 钢构厂试验管理统计信息
    "qualificationRate": 93.6, // 试验合格率，百分比
    "qualifiedTestCount": 563, // 试验通过次数
    "totalTestCount": 763, // 试验总次数
    "witnessCount": 560, // 见证次数
    "standardWitnessRate": 10.0, // 见证率标准，百分比
    "witnessRate": 13.6, // 实际见证率，百分比
    "witnessStatus": "满足" // 见证率是否满足标准
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
