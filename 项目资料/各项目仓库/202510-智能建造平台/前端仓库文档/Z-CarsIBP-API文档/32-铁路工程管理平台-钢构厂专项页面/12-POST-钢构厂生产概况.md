# 钢构厂生产概况

**接口地址**：`/znjz/ibp-service/api/ssf/special/productionStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：钢构厂生产概况

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |
| sectionAreaCode | 钢构厂工区编码，不传时统计项目或标段下全部钢构厂 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSsfProductionStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 生产概况统计信息 | SsfProductionStatisticsVO | SsfProductionStatisticsVO |
| └─ cumulativeProduction | 累计生产重量 | number(double) | number(double) |
| └─ totalDesignVolume | 设计总量 | number(double) | number(double) |
| └─ cumulativeCompletionRate | 开累完成比率（百分比） | number(double) | number(double) |
| └─ avgDailyCapacity | 日均产能 | number(double) | number(double) |
| └─ avgMonthlyCapacity | 月均产能 | number(double) | number(double) |
| └─ todayProductionTask | 今日生产统计 | SsfTodayProductionTaskVO | SsfTodayProductionTaskVO |
| │ └─ todayProgressRate | 当前待生产占比（百分比） | number(double) | number(double) |
| │ └─ plannedProductionVolume | 当前计划总量，全部生产任务的计划重量，单位吨 | number(double) | number(double) |
| │ └─ pendingProductionVolume | 待生产总量，任务状态为0的计划重量，单位吨 | number(double) | number(double) |
| │ └─ processingProductionVolume | 生产中总量，任务状态为2的计划重量，单位吨 | number(double) | number(double) |
| │ └─ totalTaskCount | 当前任务总数 | integer(int32) | integer(int32) |
| │ └─ pendingTaskCount | 待生产任务数，任务状态为0 | integer(int32) | integer(int32) |
| │ └─ processingTaskCount | 生产中任务数，任务状态为2 | integer(int32) | integer(int32) |
| └─ sectionProductionStatusList | 各标段生产实况列表 | array | SsfSectionProductionStatusVO |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ connectedFactoryCount | 已接入钢构厂 | integer(int32) | integer(int32) |
| │ └─ totalFactoryCount | 钢构厂总数 | integer(int32) | integer(int32) |
| │ └─ todayProgressRate | 今日进度（百分比） | number(double) | number(double) |
| │ └─ actualProductionVolume | 实际生产量 | number(double) | number(double) |
| │ └─ plannedProductionVolume | 计划生产量 | number(double) | number(double) |
| └─ statisticsStartDate | 统计数据起始日期，用于说明日均、月均产能的计算范围 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 生产概况统计信息
    "cumulativeProduction": 22556.3, // 累计生产重量
    "totalDesignVolume": 28000.0, // 设计总量
    "cumulativeCompletionRate": 80.56, // 开累完成比率（百分比）
    "avgDailyCapacity": 800.5, // 日均产能
    "avgMonthlyCapacity": 24015.0, // 月均产能
    "todayProductionTask": { // 今日生产统计
      "todayProgressRate": 25.36, // 当前待生产占比（百分比）
      "plannedProductionVolume": 4012.56, // 当前计划总量，全部生产任务的计划重量，单位吨
      "pendingProductionVolume": 3025.36, // 待生产总量，任务状态为0的计划重量，单位吨
      "processingProductionVolume": 1000.0, // 生产中总量，任务状态为2的计划重量，单位吨
      "totalTaskCount": 112, // 当前任务总数
      "pendingTaskCount": 56, // 待生产任务数，任务状态为0
      "processingTaskCount": 56 // 生产中任务数，任务状态为2
    },
    "sectionProductionStatusList": [ // 各标段生产实况列表
      {
        "projectId": 0, // 项目ID
        "sectionId": 0, // 标段ID
        "sectionName": "CGJXZQ-1标", // 标段名称
        "connectedFactoryCount": 3, // 已接入钢构厂
        "totalFactoryCount": 3, // 钢构厂总数
        "todayProgressRate": 80, // 今日进度（百分比）
        "actualProductionVolume": 48, // 实际生产量
        "plannedProductionVolume": 60 // 计划生产量
      }
    ],
    "statisticsStartDate": "" // 统计数据起始日期，用于说明日均、月均产能的计算范围
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
