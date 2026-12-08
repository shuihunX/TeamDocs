# 平台-拌和站混凝土强度分布

**接口地址**：`/znjz/ibp-service/api/mixPecial/mixStrengthDistributionStats`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-拌和站混凝土强度分布

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultMixStrengthDistributionStatsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 混凝土强度分布 | MixStrengthDistributionStatsVO | MixStrengthDistributionStatsVO |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ cumulativeDetails | 各强度累计生产量分布 | array | CumulativeDetail |
| │ └─ strengthGrade | 强度等级 | string | string |
| │ └─ cumulativeQuantity | 生产方量 | number | number |
| │ └─ rate | 占比 生产方量/总方量 | number | number |
| └─ todayDetails | 今日进度 | array | TodayDetail |
| │ └─ strengthGrade | 强度等级 | string | string |
| │ └─ designQuantity | 设计方量 | number | number |
| │ └─ cumulativeQuantity | 生产方量 | number | number |
| │ └─ cumulativeRate | 生产进度 生产方量/设计方量 | number | number |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 混凝土强度分布
    "projectId": 0, // 项目ID
    "cumulativeDetails": [ // 各强度累计生产量分布
      {
        "strengthGrade": "", // 强度等级
        "cumulativeQuantity": 0, // 生产方量
        "rate": 0 // 占比 生产方量/总方量
      }
    ],
    "todayDetails": [ // 今日进度
      {
        "strengthGrade": "", // 强度等级
        "designQuantity": 0, // 设计方量
        "cumulativeQuantity": 0, // 生产方量
        "cumulativeRate": 0 // 生产进度 生产方量/设计方量
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站专项页面>)
