# 按项目ID、标段ID查询工点完成量统计

**接口地址**：`/znjz/ibp-service/api/construction/log/getSiteFinishStatistic`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按项目ID、标段ID查询工点完成量统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | true | string | string |
| sectionId | 标段ID | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSiteFinishStatisticVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | SiteFinishStatisticVO | SiteFinishStatisticVO |
| └─ data | 工点完成量统计列表 | array | SiteFinishStatisticItemVO |
| │ └─ projectId | 项目ID | string | string |
| │ └─ sectionId | 标段ID | string | string |
| │ └─ siteId | 工点ID | string | string |
| │ └─ siteName | 工点名称 | string | string |
| │ └─ startTime | 开工时间 | string | string |
| │ └─ finishTime | 完工时间 | string | string |
| │ └─ finishCount | 已完成数量 | number | number |
| │ └─ designCount | 设计数量 | number | number |
| │ └─ unit | 计量单位 | string | string |
| │ └─ finishRate | 完成率 | number | number |
| └─ refreshTime | 刷新时间 | string | string |
| └─ extData | 扩展数据 | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "data": [ // 工点完成量统计列表
      {
        "projectId": "", // 项目ID
        "sectionId": "", // 标段ID
        "siteId": "", // 工点ID
        "siteName": "", // 工点名称
        "startTime": "", // 开工时间
        "finishTime": "", // 完工时间
        "finishCount": 0, // 已完成数量
        "designCount": 0, // 设计数量
        "unit": "", // 计量单位
        "finishRate": 0 // 完成率
      }
    ],
    "refreshTime": "", // 刷新时间
    "extData": "" // 扩展数据
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-施工日志接口数据>)
