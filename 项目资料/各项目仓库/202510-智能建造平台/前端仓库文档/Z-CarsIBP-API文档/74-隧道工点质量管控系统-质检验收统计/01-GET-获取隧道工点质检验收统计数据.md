# 获取隧道工点质检验收统计数据

**接口地址**：`/znjz/ibp-service/api/quality/inspection/getTunnelStatistics`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：前端仅传入隧道工点ID，接口原样返回远程接口的统计数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteId | 隧道工点ID | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultQualityInspectionTunnelStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 隧道工点质检验收统计数据 | QualityInspectionTunnelStatisticsVO | QualityInspectionTunnelStatisticsVO |
| └─ siteId | 隧道工点ID | string | string |
| └─ siteName | 隧道工点名称 | string | string |
| └─ progress | 施工进度统计 | array | ProgressVO |
| │ └─ type | 工序类型：EXCAVATION-开挖，INVERT-仰拱，SECONDARY_LINING-二衬 | string | string |
| │ └─ name | 工序名称 | string | string |
| │ └─ completedQuantity | 已完工数量，单位米 | number | number |
| │ └─ acceptedQuantity | 已验收数量，单位米 | number | number |
| │ └─ acceptanceRate | 验收率，单位百分比 | number | number |
| │ └─ averageAcceptanceCycle | 平均验收周期，单位天 | number | number |
| └─ inspectionBatch | 检验批统计 | InspectionBatchVO | InspectionBatchVO |
| │ └─ yesterdayShouldUploadCount | 昨日应传份数 | integer(int32) | integer(int32) |
| │ └─ yesterdayUploadedCount | 昨日上传份数 | integer(int32) | integer(int32) |
| │ └─ shouldReportCount | 应报检验批份数 | integer(int32) | integer(int32) |
| │ └─ reportedCount | 已报检验批份数 | integer(int32) | integer(int32) |
| │ └─ totalCount | 检验批总数 | integer(int32) | integer(int32) |
| │ └─ averageAcceptanceCycle | 平均验收周期，单位天 | number | number |
| │ └─ firstPassRate | 一次通过率，单位百分比 | number | number |
| │ └─ acceptanceCompletionRate | 验收完成率，单位百分比 | number | number |
| └─ generatedAt | 远程接口生成时间 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 隧道工点质检验收统计数据
    "siteId": "", // 隧道工点ID
    "siteName": "", // 隧道工点名称
    "progress": [ // 施工进度统计
      {
        "type": "", // 工序类型：EXCAVATION-开挖，INVERT-仰拱，SECONDARY_LINING-二衬
        "name": "", // 工序名称
        "completedQuantity": 0, // 已完工数量，单位米
        "acceptedQuantity": 0, // 已验收数量，单位米
        "acceptanceRate": 0, // 验收率，单位百分比
        "averageAcceptanceCycle": 0 // 平均验收周期，单位天
      }
    ],
    "inspectionBatch": { // 检验批统计
      "yesterdayShouldUploadCount": 0, // 昨日应传份数
      "yesterdayUploadedCount": 0, // 昨日上传份数
      "shouldReportCount": 0, // 应报检验批份数
      "reportedCount": 0, // 已报检验批份数
      "totalCount": 0, // 检验批总数
      "averageAcceptanceCycle": 0, // 平均验收周期，单位天
      "firstPassRate": 0, // 一次通过率，单位百分比
      "acceptanceCompletionRate": 0 // 验收完成率，单位百分比
    },
    "generatedAt": "" // 远程接口生成时间
  }
}
```

[返回目录](<../目录.md#tag-隧道工点质量管控系统-质检验收统计>)
