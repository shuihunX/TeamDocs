# 平台-生产损耗与原材料消耗误差

**接口地址**：`/znjz/ibp-service/api/mixPecial/materialErrorStats`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-生产损耗与原材料消耗误差

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultMaterialErrorVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 生产超差与原材料消耗误差统计 | MaterialErrorVO | MaterialErrorVO |
| └─ weeklyDesignQuantity | 设计方量 | number | number |
| └─ weeklyCumulativeQuantity | 累计方量 | number | number |
| └─ weeklyLossVolume | 近7日超差方量 | number | number |
| └─ weeklyLossVolumeRate | 近7日超差率 | number | number |
| └─ maxErrorMaterial | 误差量最大的原材料 | string | string |
| └─ maxErrorMaterialValue | 误差量最大超差量 | number | number |
| └─ weeklyMaxLossRate | 近7日最大超差率 | number | number |
| └─ weeklyDailyLossList | 近7日每日超差量列表 | array | DailyLossVO |
| │ └─ dateTime | 日期 | string(date) | string(date) |
| │ └─ designQuantity | 设计方量 | number | number |
| │ └─ cumulativeQuantity | 累计方量 | number | number |
| │ └─ maxLossRate | 最大超差率 | number | number |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 生产超差与原材料消耗误差统计
    "weeklyDesignQuantity": 0, // 设计方量
    "weeklyCumulativeQuantity": 0, // 累计方量
    "weeklyLossVolume": 35689.52, // 近7日超差方量
    "weeklyLossVolumeRate": 37.8, // 近7日超差率
    "maxErrorMaterial": "", // 误差量最大的原材料
    "maxErrorMaterialValue": 6699.3, // 误差量最大超差量
    "weeklyMaxLossRate": 13.5, // 近7日最大超差率
    "weeklyDailyLossList": [ // 近7日每日超差量列表
      {
        "dateTime": "", // 日期
        "designQuantity": 0, // 设计方量
        "cumulativeQuantity": 0, // 累计方量
        "maxLossRate": 0 // 最大超差率
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站专项页面>)
