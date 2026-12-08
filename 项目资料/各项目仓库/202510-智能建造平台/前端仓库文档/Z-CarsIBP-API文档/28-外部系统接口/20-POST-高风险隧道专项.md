# 高风险隧道专项

**接口地址**：`/znjz/ibp-service/api/zndx/highRiskTunnelSpecialStats`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：高风险隧道专项

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| orderBy | 排序字段 | body | false | string | string |
| isAsc | 是否升序排序 | body | false | boolean | boolean |
| projectId | 项目ID | body | false | string | string |
| sectionId | 标段ID | body | false | string | string |
| initialRiskLevel | 初设批复等级 | body | false | string | string |
| riskStatus | 风险状态 | body | false | string | string |
| designRiskLevel | 设计风险等级 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultHighRiskTunnelSpecialStatsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 高风险隧道专项统计 | HighRiskTunnelSpecialStatsVO | HighRiskTunnelSpecialStatsVO |
| └─ highRiskParagraphTotalLength | 高风险段落总长，单位米 | number | number |
| └─ highRiskParagraphFootage | 高风险段落进尺，单位米 | number | number |
| └─ highRiskSectionCount | 高风险段落数 | integer(int64) | integer(int64) |
| └─ extremelyHighRiskSectionCount | 极高风险段落数 | integer(int64) | integer(int64) |
| └─ passingRiskStatusCount | 正在通过风险状态数量 | integer(int64) | integer(int64) |
| └─ notPassedRiskStatusCount | 未通过风险状态数量 | integer(int64) | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 高风险隧道专项统计
    "highRiskParagraphTotalLength": 0, // 高风险段落总长，单位米
    "highRiskParagraphFootage": 0, // 高风险段落进尺，单位米
    "highRiskSectionCount": 0, // 高风险段落数
    "extremelyHighRiskSectionCount": 0, // 极高风险段落数
    "passingRiskStatusCount": 0, // 正在通过风险状态数量
    "notPassedRiskStatusCount": 0 // 未通过风险状态数量
  }
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
