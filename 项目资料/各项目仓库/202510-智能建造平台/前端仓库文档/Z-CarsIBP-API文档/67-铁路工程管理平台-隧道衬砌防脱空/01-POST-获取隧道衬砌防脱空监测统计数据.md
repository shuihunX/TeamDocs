# 获取隧道衬砌防脱空监测统计数据

**接口地址**：`/znjz/ibp-service/api/SMS/monitor-stats`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据标段ID和工点ID查询监测统计数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | true | string | string |
| siteId | 工点ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultMonitorStatsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 隧道衬砌防脱空监测统计数据 | MonitorStatsVO | MonitorStatsVO |
| └─ monitorSectionCount | 监测段落数 | integer(int64) | integer(int64) |
| └─ monitorMileage | 监测里程 | number(double) | number(double) |
| └─ completeSectionCount | 已完成监测段落数 | integer(int64) | integer(int64) |
| └─ completeMileage | 已完成监测里程 | number(double) | number(double) |
| └─ overallEvaluation | 总体评价编码 | integer(int32) | integer(int32) |
| └─ overallEvaluationName | 总体评价名称 | string | string |
| └─ evaluationTop10 | 近10个段落评价编码 | integer(int32) | integer(int32) |
| └─ evaluationTop10Name | 近10个段落评价名称 | string | string |
| └─ monitorTasks | 监测任务列表 | array | MonitorTaskVO |
| │ └─ taskId | 监测段落或任务ID | string | string |
| │ └─ mileageFrom | 起点里程 | string | string |
| │ └─ mileageTo | 终点里程 | string | string |
| │ └─ liningLength | 浇筑长度 | number(double) | number(double) |
| │ └─ schemeName | 监测方案名称 | string | string |
| │ └─ evaluateGrade | 评估等级 | string | string |
| │ └─ uploadStatus | 上传状态 | boolean | boolean |
| │ └─ monitorTime | 监测时间 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 隧道衬砌防脱空监测统计数据
    "monitorSectionCount": 0, // 监测段落数
    "monitorMileage": 0, // 监测里程
    "completeSectionCount": 0, // 已完成监测段落数
    "completeMileage": 0, // 已完成监测里程
    "overallEvaluation": 0, // 总体评价编码
    "overallEvaluationName": "", // 总体评价名称
    "evaluationTop10": 0, // 近10个段落评价编码
    "evaluationTop10Name": "", // 近10个段落评价名称
    "monitorTasks": [ // 监测任务列表
      {
        "taskId": "", // 监测段落或任务ID
        "mileageFrom": "", // 起点里程
        "mileageTo": "", // 终点里程
        "liningLength": 0, // 浇筑长度
        "schemeName": "", // 监测方案名称
        "evaluateGrade": "", // 评估等级
        "uploadStatus": false, // 上传状态
        "monitorTime": "" // 监测时间
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道衬砌防脱空>)
