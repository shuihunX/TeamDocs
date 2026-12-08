# 按项目ID、标段ID获取工点状态统计

**接口地址**：`/znjz/ibp-service/api/construction/log/getSiteStateStatistic`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按项目ID、标段ID获取工点状态统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | true | string | string |
| bidsectionId | 标段ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSiteStateStatisticVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | SiteStateStatisticVO | SiteStateStatisticVO |
| └─ data | 工点状态统计列表 | array | SiteStateStatisticItemVO |
| │ └─ projectId | 项目ID | string | string |
| │ └─ sectionId | 标段ID | string | string |
| │ └─ siteId | 工点ID | string | string |
| │ └─ openDay | 开工天数 | integer(int32) | integer(int32) |
| │ └─ status | 工点状态编码，0-未开工，1-开工，3-完工，20-停工（暂停） | string | string |
| │ └─ statusName | 工点状态名称 | string | string |
| └─ refreshTime | 刷新时间 | string | string |
| └─ extData | 扩展数据 | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "data": [ // 工点状态统计列表
      {
        "projectId": "", // 项目ID
        "sectionId": "", // 标段ID
        "siteId": "", // 工点ID
        "openDay": 0, // 开工天数
        "status": "", // 工点状态编码，0-未开工，1-开工，3-完工，20-停工（暂停）
        "statusName": "" // 工点状态名称
      }
    ],
    "refreshTime": "", // 刷新时间
    "extData": "" // 扩展数据
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-施工日志接口数据>)
