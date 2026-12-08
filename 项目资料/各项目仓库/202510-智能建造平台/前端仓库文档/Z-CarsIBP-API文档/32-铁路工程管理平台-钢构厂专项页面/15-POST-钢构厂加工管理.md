# 钢构厂加工管理

**接口地址**：`/znjz/ibp-service/api/ssf/special/processingStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：钢构厂各专业加工情况和近七日加工情况

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |
| sectionAreaCode | 钢构厂工区编码，不传时统计项目或标段下全部钢构厂 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSsfProcessingStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 钢构厂加工管理统计信息 | SsfProcessingStatisticsVO | SsfProcessingStatisticsVO |
| └─ professionalProcessingList | 各工程专业加工统计 | array | ProfessionalProcessingVO |
| │ └─ engineeringMajor | 工程专业 | string | string |
| │ └─ cumulativeProductionWeight | 累计生产总量，单位吨 | number(double) | number(double) |
| │ └─ proportion | 累计生产总量占比，百分比 | number(double) | number(double) |
| │ └─ currentProcessingTaskCount | 当前加工任务数，关联生产任务主表后状态为2的构件任务明细数量 | integer(int32) | integer(int32) |
| │ └─ plannedWeight | 计划重量，单位吨 | number(double) | number(double) |
| │ └─ pendingWeight | 待生产重量，关联生产任务主表后状态为0的任务计划重量，单位吨 | number(double) | number(double) |
| │ └─ processingWeight | 生产中任务计划重量，关联生产任务主表后状态为2的任务计划重量，单位吨 | number(double) | number(double) |
| └─ weeklyProcessingList | 近七日加工情况 | array | DailyProcessingVO |
| │ └─ processingDate | 生产日期 | string(date) | string(date) |
| │ └─ productionCount | 生产件数 | integer(int32) | integer(int32) |
| │ └─ productionWeight | 生产重量，单位吨 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 钢构厂加工管理统计信息
    "professionalProcessingList": [ // 各工程专业加工统计
      {
        "engineeringMajor": "桥梁", // 工程专业
        "cumulativeProductionWeight": 55678.98, // 累计生产总量，单位吨
        "proportion": 45.3, // 累计生产总量占比，百分比
        "currentProcessingTaskCount": 120, // 当前加工任务数，关联生产任务主表后状态为2的构件任务明细数量
        "plannedWeight": 800.35, // 计划重量，单位吨
        "pendingWeight": 600.15, // 待生产重量，关联生产任务主表后状态为0的任务计划重量，单位吨
        "processingWeight": 200.2 // 生产中任务计划重量，关联生产任务主表后状态为2的任务计划重量，单位吨
      }
    ],
    "weeklyProcessingList": [ // 近七日加工情况
      {
        "processingDate": "", // 生产日期
        "productionCount": 120, // 生产件数
        "productionWeight": 80.56 // 生产重量，单位吨
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
