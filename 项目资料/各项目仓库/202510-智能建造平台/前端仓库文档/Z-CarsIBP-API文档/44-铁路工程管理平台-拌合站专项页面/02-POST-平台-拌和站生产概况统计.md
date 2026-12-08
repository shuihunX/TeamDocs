# 平台-拌和站生产概况统计

**接口地址**：`/znjz/ibp-service/api/mixPecial/mixProductionStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-拌和站生产概况统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultMixProductionStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 生产概况统计信息 | MixProductionStatisticsVO | MixProductionStatisticsVO |
| └─ cumulativeProductionVolume | 累计生产方量 | number(double) | number(double) |
| └─ dailyAverageCapacity | 日均产能 | number(double) | number(double) |
| └─ monthlyAverageCapacity | 月均产能 | number(double) | number(double) |
| └─ todayProductionTask | 今日生产任务统计 | TodayProductionTaskVO | TodayProductionTaskVO |
| │ └─ totalTaskCount | 任务总数 | integer(int32) | integer(int32) |
| │ └─ inProductionCount | 生产中任务数 | integer(int32) | integer(int32) |
| │ └─ todayIssuedCount | 今日下发任务数 | integer(int32) | integer(int32) |
| │ └─ completedCount | 已完成任务数 | integer(int32) | integer(int32) |
| │ └─ completionRate | 完成率（百分比） | number(double) | number(double) |
| │ └─ plannedProductionVolume | 计划生产方量 | number(double) | number(double) |
| │ └─ actualProductionVolume | 已生产方量 | number(double) | number(double) |
| │ └─ todayPlannedVolume | 今日计划生产量 | number(double) | number(double) |
| └─ sectionProductionStatusList | 各标段生产实况列表 | array | SectionProductionStatusVO |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ mixingName | 拌和站名称 | string | string |
| │ └─ mixingStationCount | 已接入拌和站 | string | string |
| │ └─ mixingStationTotal | 拌和站总数 | string | string |
| │ └─ disposalAlarmCount | 今日已处置报警次数 | string | string |
| │ └─ todayAlarmCount | 今日报警次数 | string | string |
| │ └─ todayTaskRate | 今日任务进度（百分比） | number(double) | number(double) |
| │ └─ completedTask | 已完成任务 | string | string |
| │ └─ todayTaskTotal | 任务总数 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 生产概况统计信息
    "cumulativeProductionVolume": 22556.3, // 累计生产方量
    "dailyAverageCapacity": 22556.3, // 日均产能
    "monthlyAverageCapacity": 22556.3, // 月均产能
    "todayProductionTask": { // 今日生产任务统计
      "totalTaskCount": 400, // 任务总数
      "inProductionCount": 200, // 生产中任务数
      "todayIssuedCount": 350, // 今日下发任务数
      "completedCount": 50, // 已完成任务数
      "completionRate": 25.36, // 完成率（百分比）
      "plannedProductionVolume": 4012.56, // 计划生产方量
      "actualProductionVolume": 3025.36, // 已生产方量
      "todayPlannedVolume": 3025.36 // 今日计划生产量
    },
    "sectionProductionStatusList": [ // 各标段生产实况列表
      {
        "projectId": 0, // 项目ID
        "sectionId": 0, // 标段ID
        "sectionName": "CGJXZQ-1标", // 标段名称
        "mixingName": "CGJXZQ-1标", // 拌和站名称
        "mixingStationCount": 3, // 已接入拌和站
        "mixingStationTotal": 3, // 拌和站总数
        "disposalAlarmCount": 2, // 今日已处置报警次数
        "todayAlarmCount": 3, // 今日报警次数
        "todayTaskRate": 80, // 今日任务进度（百分比）
        "completedTask": 48, // 已完成任务
        "todayTaskTotal": 60 // 任务总数
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站专项页面>)
