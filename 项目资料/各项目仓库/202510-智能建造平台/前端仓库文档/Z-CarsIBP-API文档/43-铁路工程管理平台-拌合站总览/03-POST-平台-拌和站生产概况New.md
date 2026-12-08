# 平台-拌和站生产概况New

**接口地址**：`/znjz/ibp-service/api/mixing/mixOverviewNew`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-拌和站生产概况New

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
| 200 | OK | ResultListMixOverviewVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | MixOverviewVO |
| └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ producitionOverviewVO | 生产统计 | ProducitionOverviewVO | ProducitionOverviewVO |
| │ └─ totalTaskCount | 任务总数 | number | number |
| │ └─ totalCompleted | 已完成任务总数 | number | number |
| │ └─ productionProgress | 生产进度 | number | number |
| │ └─ totalDesignVolume | 设计方量总和 | number | number |
| │ └─ totalVolumeSum | 累计方量总和 | number | number |
| │ └─ totalOverToleranceVolume | 超差方量总和 | number | number |
| │ └─ lossRate | 超差率平均值 | number | number |
| └─ alarmVO | 报警统计 | AlarmVO | AlarmVO |
| │ └─ alarmTotalCount | 报警总数 | integer(int32) | integer(int32) |
| │ └─ alarmHandledCount | 已处置报警数 | integer(int32) | integer(int32) |
| │ └─ disposalRate | 处置率 | number | number |
| │ └─ primaryLevelHandled | 初级报警已处置数 | string | string |
| │ └─ primaryLevelTotal | 初级报警总数 | string | string |
| │ └─ secondaryLevelHandled | 中级报警已处置数 | string | string |
| │ └─ secondaryLevelTotal | 中级报警总数 | string | string |
| │ └─ advancedLevelHandled | 高级报警已处置数 | string | string |
| │ └─ advancedLevelTotal | 高级报警总数 | string | string |
| │ └─ timeAlarmCountHandled | 已处置时间报警数量 | integer(int32) | integer(int32) |
| │ └─ timeAlarmCount | 时间报警数量 | integer(int32) | integer(int32) |
| └─ materialVO | 原材料消耗 | MaterialVO | MaterialVO |
| │ └─ setDosageTotal | 设定重量 | number | number |
| │ └─ consumeTotal | 实际消耗重量 | number | number |
| │ └─ errorValue | 误差 | number | number |
| │ └─ useRate | 消耗占比 | number | number |
| │ └─ maxErrorMaterial | 消耗误差最大原料名称 | string | string |
| └─ mixExperimentalSpecialVO | 试验考核 | MixExperimentalSpecialVO | MixExperimentalSpecialVO |
| │ └─ experimentalNum | 试验总次数 | integer(int32) | integer(int32) |
| │ └─ parallelNum | 平行次数 | integer(int32) | integer(int32) |
| │ └─ witnessNum | 见证次数 | integer(int32) | integer(int32) |
| │ └─ experimentalDetailsVOList |  | array | MixExperimentalDetailsVO |
| │ │ └─ id | 主键ID | string | string |
| │ │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ │ └─ sectionName | 标段名称 | string | string |
| │ │ └─ sectionIdStr | 拌和站标段ID | string | string |
| │ │ └─ experimentalTypeId | 试验类型ID | string | string |
| │ │ └─ experimentalType | 试验类型 | string | string |
| │ │ └─ experimentalName | 试验名称 | string | string |
| │ │ └─ experimentalNum | 试验总次数 | integer(int32) | integer(int32) |
| │ │ └─ type | 试验类型(1-平行,2-见证) | integer(int32) | integer(int32) |
| │ │ └─ testNum | 平行/见证次数 | integer(int32) | integer(int32) |
| │ │ └─ testRatio | 平行/见证比率 | number(double) | number(double) |
| │ │ └─ standardWitnessRate | 标准平行/见证率 | number(double) | number(double) |
| │ │ └─ isSatisfied | 是否满足 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "sectionId": 0, // 标段ID
      "projectId": 0, // 项目ID
      "sectionName": "", // 标段名称
      "producitionOverviewVO": { // 生产统计
        "totalTaskCount": 0, // 任务总数
        "totalCompleted": 0, // 已完成任务总数
        "productionProgress": 0, // 生产进度
        "totalDesignVolume": 0, // 设计方量总和
        "totalVolumeSum": 0, // 累计方量总和
        "totalOverToleranceVolume": 0, // 超差方量总和
        "lossRate": 0 // 超差率平均值
      },
      "alarmVO": { // 报警统计
        "alarmTotalCount": 0, // 报警总数
        "alarmHandledCount": 0, // 已处置报警数
        "disposalRate": 0, // 处置率
        "primaryLevelHandled": "", // 初级报警已处置数
        "primaryLevelTotal": "", // 初级报警总数
        "secondaryLevelHandled": "", // 中级报警已处置数
        "secondaryLevelTotal": "", // 中级报警总数
        "advancedLevelHandled": "", // 高级报警已处置数
        "advancedLevelTotal": "", // 高级报警总数
        "timeAlarmCountHandled": 0, // 已处置时间报警数量
        "timeAlarmCount": 0 // 时间报警数量
      },
      "materialVO": { // 原材料消耗
        "setDosageTotal": 0, // 设定重量
        "consumeTotal": 0, // 实际消耗重量
        "errorValue": 0, // 误差
        "useRate": 0, // 消耗占比
        "maxErrorMaterial": "" // 消耗误差最大原料名称
      },
      "mixExperimentalSpecialVO": { // 试验考核
        "experimentalNum": 0, // 试验总次数
        "parallelNum": 0, // 平行次数
        "witnessNum": 0, // 见证次数
        "experimentalDetailsVOList": [
          {
            "id": "", // 主键ID
            "sectionId": 0, // 标段ID
            "projectId": 0, // 项目ID
            "sectionName": "", // 标段名称
            "sectionIdStr": "", // 拌和站标段ID
            "experimentalTypeId": "", // 试验类型ID
            "experimentalType": "", // 试验类型
            "experimentalName": "", // 试验名称
            "experimentalNum": 0, // 试验总次数
            "type": 0, // 试验类型(1-平行,2-见证)
            "testNum": 0, // 平行/见证次数
            "testRatio": 0, // 平行/见证比率
            "standardWitnessRate": 0, // 标准平行/见证率
            "isSatisfied": 0 // 是否满足
          }
        ]
      }
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站总览>)
