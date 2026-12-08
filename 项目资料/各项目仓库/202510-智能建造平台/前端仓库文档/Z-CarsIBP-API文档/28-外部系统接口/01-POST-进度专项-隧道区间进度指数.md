# 进度专项-隧道区间进度指数

**接口地址**：`/znjz/ibp-service/api/zndx/tunnelSiteProgressIndex`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：查询隧道下区间进度指数

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| sourceId | 数据来源ID，兼容前端传 sourceId 表示标段ID | body | false | string | string |
| tunnelId | 隧道ID | body | false | string | string |
| buildId | 构筑物ID，兼容前端传 buildId 表示隧道ID | body | false | string | string |
| startDate | 开始日期，格式：yyyy-MM-dd | body | false | string | string |
| endDate | 结束日期，格式：yyyy-MM-dd | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultTunnelSiteProgressIndexVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 隧道区间进度指数返回结果 | TunnelSiteProgressIndexVO | TunnelSiteProgressIndexVO |
| └─ sectionId | 标段ID | string | string |
| └─ sectionName | 标段名称 | string | string |
| └─ startDate | 开始日期 | string | string |
| └─ endDate | 结束日期 | string | string |
| └─ tunnelOptions | 隧道筛选项 | array | TunnelProgressTunnelOptionVO |
| │ └─ tunnelId | 隧道ID | string | string |
| │ └─ tunnelName | 隧道名称 | string | string |
| └─ rows | 区间行数据 | array | TunnelSiteProgressIndexRowVO |
| │ └─ serialNo | 序号 | integer(int32) | integer(int32) |
| │ └─ intervalId | 区间ID | string | string |
| │ └─ intervalName | 区间名称 | string | string |
| │ └─ siteId | 工点ID，兼容旧前端，返回区间ID | string | string |
| │ └─ siteName | 工点名称，兼容旧前端，返回区间名称 | string | string |
| │ └─ completionIndex | 完成指数 | number | number |
| │ └─ pathWeight | 路径权重 | string | string |
| │ └─ currentCompleteMeter | 当期完成，单位：米 | number | number |
| │ └─ initialRemainMeter | 期初剩余，单位：米 | number | number |
| │ └─ currentPlanMeter | 当期计划，单位：米 | number | number |
| │ └─ throughDate | 贯通日期 | string | string |
| │ └─ remainingDurationDays | 剩余工期，单位：天 | integer(int64) | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 隧道区间进度指数返回结果
    "sectionId": "", // 标段ID
    "sectionName": "", // 标段名称
    "startDate": "", // 开始日期
    "endDate": "", // 结束日期
    "tunnelOptions": [ // 隧道筛选项
      {
        "tunnelId": "", // 隧道ID
        "tunnelName": "" // 隧道名称
      }
    ],
    "rows": [ // 区间行数据
      {
        "serialNo": 0, // 序号
        "intervalId": "", // 区间ID
        "intervalName": "", // 区间名称
        "siteId": "", // 工点ID，兼容旧前端，返回区间ID
        "siteName": "", // 工点名称，兼容旧前端，返回区间名称
        "completionIndex": 0, // 完成指数
        "pathWeight": "", // 路径权重
        "currentCompleteMeter": 0, // 当期完成，单位：米
        "initialRemainMeter": 0, // 期初剩余，单位：米
        "currentPlanMeter": 0, // 当期计划，单位：米
        "throughDate": "", // 贯通日期
        "remainingDurationDays": 0 // 剩余工期，单位：天
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
