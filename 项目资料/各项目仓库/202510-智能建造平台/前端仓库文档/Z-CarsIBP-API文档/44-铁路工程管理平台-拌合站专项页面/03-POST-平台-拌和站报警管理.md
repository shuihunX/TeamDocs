# 平台-拌和站报警管理

**接口地址**：`/znjz/ibp-service/api/mixPecial/mixAlarmStats`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-拌和站报警管理

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultMixAlarmStatisticsPageVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 标段报警统计专项页面VO | MixAlarmStatisticsPageVO | MixAlarmStatisticsPageVO |
| └─ totalAlarmCount | 报警总数 | integer(int32) | integer(int32) |
| └─ disposedAlarmCount | 已处置报警数 | integer(int32) | integer(int32) |
| └─ closeAlarmCount | 已闭合报警数 | integer(int32) | integer(int32) |
| └─ disposalRate | 处置率（百分比） | number(double) | number(double) |
| └─ primaryLevelRate | 初级报警比例 | string | string |
| └─ primaryLevelTotal | 初级报警总数 | string | string |
| └─ secondaryLevelRate | 中级报警比例 | string | string |
| └─ secondaryLevelTotal | 中级报警总数 | string | string |
| └─ advancedLevelRate | 高级报警比例 | string | string |
| └─ advancedLevelTotal | 高级报警总数 | string | string |
| └─ timeAlarmRate | 时间报警比例 | string | string |
| └─ timeAlarmTotal | 时间报警总数 | string | string |
| └─ todayAlarmDetail | 今日报警数据 | TodayAlarmDetail | TodayAlarmDetail |
| │ └─ alarmTotal | 报警总数 | string | string |
| │ └─ disposalRate | 处置率 | number(double) | number(double) |
| │ └─ disposalTimeAlarmCount | 时间报警已处置数量 | integer(int32) | integer(int32) |
| │ └─ timeAlarmCount | 时间报警数量 | integer(int32) | integer(int32) |
| │ └─ disposalDiskAlarmCount | 盘报警已处置数量 | integer(int32) | integer(int32) |
| │ └─ diskAlarmCount | 盘报警数量 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 标段报警统计专项页面VO
    "totalAlarmCount": 660, // 报警总数
    "disposedAlarmCount": 600, // 已处置报警数
    "closeAlarmCount": 600, // 已闭合报警数
    "disposalRate": 80, // 处置率（百分比）
    "primaryLevelRate": "", // 初级报警比例
    "primaryLevelTotal": "", // 初级报警总数
    "secondaryLevelRate": "", // 中级报警比例
    "secondaryLevelTotal": "", // 中级报警总数
    "advancedLevelRate": "", // 高级报警比例
    "advancedLevelTotal": "", // 高级报警总数
    "timeAlarmRate": "", // 时间报警比例
    "timeAlarmTotal": "", // 时间报警总数
    "todayAlarmDetail": { // 今日报警数据
      "alarmTotal": "", // 报警总数
      "disposalRate": 0, // 处置率
      "disposalTimeAlarmCount": 0, // 时间报警已处置数量
      "timeAlarmCount": 0, // 时间报警数量
      "disposalDiskAlarmCount": 0, // 盘报警已处置数量
      "diskAlarmCount": 0 // 盘报警数量
    }
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站专项页面>)
