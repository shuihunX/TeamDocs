# 平台-拌和站总览

**接口地址**：`/znjz/ibp-service/api/mixing/mixOverviewStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-拌和站标段生产统计明细

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | false | string | string |
| startTime | 开始时间 yyyy-MM-dd HH:mm:ss | body | false | string(date-time) | string(date-time) |
| endTime | 结束时间 yyyy-MM-dd HH:mm:ss | body | false | string(date-time) | string(date-time) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultMixOverviewStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 拌和站总览VO | MixOverviewStatisticsVO | MixOverviewStatisticsVO |
| └─ sectionId | 标段ID | string | string |
| └─ projectId | 项目ID | string | string |
| └─ accessCount | 接入数量 | integer(int32) | integer(int32) |
| └─ accessTotal | 拌合站总数 | integer(int32) | integer(int32) |
| └─ taskCount | 生产任务(个) | integer(int32) | integer(int32) |
| └─ plannedProduction | 计划生产(m³) | number | number |
| └─ cumulativeProduction | 累计生产(m³) | number | number |
| └─ totalProductionVolume | 累计生产方量(m³) 至今累计 | number | number |
| └─ alarmTotal | 报警总数 | integer(int32) | integer(int32) |
| └─ basicAlarm | 初级报警 | integer(int32) | integer(int32) |
| └─ intermediateAlarm | 中级报警 | integer(int32) | integer(int32) |
| └─ advancedAlarm | 高级报警 | integer(int32) | integer(int32) |
| └─ todayDisposed | 已处置 | integer(int32) | integer(int32) |
| └─ todayUnDisposed | 未处置 | integer(int32) | integer(int32) |
| └─ todayTimeAlarm | 时间报警 | integer(int32) | integer(int32) |
| └─ todayBatchAlarm | 盘报警 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 拌和站总览VO
    "sectionId": "", // 标段ID
    "projectId": "", // 项目ID
    "accessCount": 0, // 接入数量
    "accessTotal": 0, // 拌合站总数
    "taskCount": 0, // 生产任务(个)
    "plannedProduction": 0, // 计划生产(m³)
    "cumulativeProduction": 0, // 累计生产(m³)
    "totalProductionVolume": 0, // 累计生产方量(m³) 至今累计
    "alarmTotal": 0, // 报警总数
    "basicAlarm": 0, // 初级报警
    "intermediateAlarm": 0, // 中级报警
    "advancedAlarm": 0, // 高级报警
    "todayDisposed": 0, // 已处置
    "todayUnDisposed": 0, // 未处置
    "todayTimeAlarm": 0, // 时间报警
    "todayBatchAlarm": 0 // 盘报警
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站总览>)
