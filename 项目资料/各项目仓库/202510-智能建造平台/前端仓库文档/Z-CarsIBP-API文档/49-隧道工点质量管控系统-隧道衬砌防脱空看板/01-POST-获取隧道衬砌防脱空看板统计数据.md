# 获取隧道衬砌防脱空看板统计数据

**接口地址**：`/znjz/ibp-service/api/laser/lining-anti-detachment/statistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：返回监测里程、监测段落、A/B/C/D/未评价统计及监测任务展示数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | true | string | string |
| siteId | 工点ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultTunnelLiningAntiDetachmentStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 隧道衬砌防脱空看板统计数据 | TunnelLiningAntiDetachmentStatisticsVO | TunnelLiningAntiDetachmentStatisticsVO |
| └─ totalMileage | 监测总里程 | number(double) | number(double) |
| └─ completedMileage | 已完成监测里程 | number(double) | number(double) |
| └─ totalSectionCount | 监测总段落数 | integer(int64) | integer(int64) |
| └─ completedSectionCount | 已完成监测段落数 | integer(int64) | integer(int64) |
| └─ evaluationStatistics | 评价统计 | TunnelLiningAntiDetachmentEvaluationStatisticsVO | TunnelLiningAntiDetachmentEvaluationStatisticsVO |
| │ └─ unevaluatedCount | 未评价数量 | integer(int64) | integer(int64) |
| │ └─ acount |  | integer(int64) | integer(int64) |
| │ └─ bcount |  | integer(int64) | integer(int64) |
| │ └─ ccount |  | integer(int64) | integer(int64) |
| │ └─ dcount |  | integer(int64) | integer(int64) |
| └─ monitorTasks | 监测任务列表，仅包含起点里程、终点里程和评价等级 | array | TunnelLiningAntiDetachmentTaskVO |
| │ └─ taskId | 监测段落或任务ID | string | string |
| │ └─ mileageFrom | 起点里程 | string | string |
| │ └─ mileageTo | 终点里程 | string | string |
| │ └─ evaluateGrade | 评价等级 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 隧道衬砌防脱空看板统计数据
    "totalMileage": 0, // 监测总里程
    "completedMileage": 0, // 已完成监测里程
    "totalSectionCount": 0, // 监测总段落数
    "completedSectionCount": 0, // 已完成监测段落数
    "evaluationStatistics": { // 评价统计
      "unevaluatedCount": 0, // 未评价数量
      "acount": 0,
      "bcount": 0,
      "ccount": 0,
      "dcount": 0
    },
    "monitorTasks": [ // 监测任务列表，仅包含起点里程、终点里程和评价等级
      {
        "taskId": "", // 监测段落或任务ID
        "mileageFrom": "", // 起点里程
        "mileageTo": "", // 终点里程
        "evaluateGrade": "" // 评价等级
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-隧道工点质量管控系统-隧道衬砌防脱空看板>)
