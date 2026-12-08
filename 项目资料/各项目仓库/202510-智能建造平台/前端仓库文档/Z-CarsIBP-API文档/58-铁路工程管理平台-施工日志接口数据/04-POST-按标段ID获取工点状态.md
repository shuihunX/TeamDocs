# 按标段ID获取工点状态

**接口地址**：`/znjz/ibp-service/api/construction/log/getSiteCurrentStateByBdid`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按标段ID获取工点状态

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| bidsectionId | 标段ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSiteCurrentStateVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | SiteCurrentStateVO | SiteCurrentStateVO |
| └─ data | 工点状态列表 | array | SiteCurrentStateItemVO |
| │ └─ siteid | 工点ID | string | string |
| │ └─ projectid | 项目ID | string | string |
| │ └─ bidsectionid | 标段ID | string | string |
| │ └─ workareaid | 工区ID | string | string |
| │ └─ sitename | 工点名称 | string | string |
| │ └─ sitestate | 工点状态 | integer(int32) | integer(int32) |
| │ └─ useflag | 是否启用 | integer(int32) | integer(int32) |
| │ └─ createdate | 创建时间 | string | string |
| │ └─ updatedate | 更新时间 | string | string |
| └─ refreshTime | 刷新时间 | string | string |
| └─ extData | 扩展数据 | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "data": [ // 工点状态列表
      {
        "siteid": "", // 工点ID
        "projectid": "", // 项目ID
        "bidsectionid": "", // 标段ID
        "workareaid": "", // 工区ID
        "sitename": "", // 工点名称
        "sitestate": 0, // 工点状态
        "useflag": 0, // 是否启用
        "createdate": "", // 创建时间
        "updatedate": "" // 更新时间
      }
    ],
    "refreshTime": "", // 刷新时间
    "extData": "" // 扩展数据
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-施工日志接口数据>)
