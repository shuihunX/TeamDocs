# 进度专项-标段隧道进度指数

**接口地址**：`/znjz/ibp-service/api/zndx/sectionTunnelProgressIndex`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：查询标段下隧道进度指数

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | false | string | string |
| sectionId | 标段ID | body | false | string | string |
| sourceId | 数据来源ID，兼容前端传 sourceId 表示标段ID | body | false | string | string |
| startMonth | 开始月份，格式：yyyy-MM | body | false | string | string |
| endMonth | 结束月份，格式：yyyy-MM | body | false | string | string |
| progressEvaluation | 进度评价筛选，可选值：≥1.0、0.9-1.0、0.7-0.9、＜0.7 | body | false | string | string |
| status | 当前隧道状态：0未开工、1建设中、2已完工 | body | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSectionTunnelProgressIndexVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 标段隧道进度指数返回结果 | SectionTunnelProgressIndexVO | SectionTunnelProgressIndexVO |
| └─ sectionId | 标段ID | string | string |
| └─ sectionName | 标段名称 | string | string |
| └─ monthHeaders | 月份表头 | array | TunnelProgressMonthHeaderVO |
| │ └─ month | 月份，格式：yyyy-MM | string | string |
| │ └─ label | 前端展示名称 | string | string |
| │ └─ current | 是否当期 | boolean | boolean |
| └─ rows | 隧道行数据 | array | SectionTunnelProgressIndexRowVO |
| │ └─ serialNo | 序号 | integer(int32) | integer(int32) |
| │ └─ sectionId | 标段ID | string | string |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ tunnelId | 隧道ID | string | string |
| │ └─ tunnelName | 隧道名称 | string | string |
| │ └─ statusFlag | 当前隧道状态：0未开工、1建设中、2已完工 | integer(int64) | integer(int64) |
| │ └─ statusName | 当前隧道状态名称 | string | string |
| │ └─ throughDate | 贯通时间 | string | string |
| │ └─ currentIndex | 当期完成指数 | number | number |
| │ └─ monthIndexMap | 月份完成指数，key 为 yyyy-MM | object | object |
| │ └─ averageIndex | 平均完成指数 | number | number |
| │ └─ currentProgress | 当期进展 | string | string |
| │ └─ problemSuggestion | 问题和建议 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 标段隧道进度指数返回结果
    "sectionId": "", // 标段ID
    "sectionName": "", // 标段名称
    "monthHeaders": [ // 月份表头
      {
        "month": "", // 月份，格式：yyyy-MM
        "label": "", // 前端展示名称
        "current": false // 是否当期
      }
    ],
    "rows": [ // 隧道行数据
      {
        "serialNo": 0, // 序号
        "sectionId": "", // 标段ID
        "sectionName": "", // 标段名称
        "tunnelId": "", // 隧道ID
        "tunnelName": "", // 隧道名称
        "statusFlag": 0, // 当前隧道状态：0未开工、1建设中、2已完工
        "statusName": "", // 当前隧道状态名称
        "throughDate": "", // 贯通时间
        "currentIndex": 0, // 当期完成指数
        "monthIndexMap": "", // 月份完成指数，key 为 yyyy-MM
        "averageIndex": 0, // 平均完成指数
        "currentProgress": "", // 当期进展
        "problemSuggestion": "" // 问题和建议
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
