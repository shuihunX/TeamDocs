# 各种维度统计掌子面以及开工情况

**接口地址**：`/znjz/ibp-service/api/zndx/projectProgressMultiDimensional`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：各种维度统计掌子面以及开工情况

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| raw |  | body | false | object | object |
| config |  | body | false | JSONConfig | JSONConfig |
| └─ keyComparator |  |  | false | object | object |
| └─ ignoreError |  |  | false | boolean | boolean |
| └─ ignoreCase |  |  | false | boolean | boolean |
| └─ dateFormat |  |  | false | string | string |
| └─ ignoreNullValue |  |  | false | boolean | boolean |
| └─ transientSupport |  |  | false | boolean | boolean |
| └─ stripTrailingZeros |  |  | false | boolean | boolean |
| └─ checkDuplicate |  |  | false | boolean | boolean |
| └─ writeLongAsString |  |  | false | boolean | boolean |
| └─ order |  |  | false | boolean | boolean |
| empty |  | body | false | boolean | boolean |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListProjectProgressAnalyzeVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ProjectProgressAnalyzeVO |
| └─ projectId | 项目ID | integer(int32) | integer(int32) |
| └─ sectionId | 标段ID | integer(int32) | integer(int32) |
| └─ sectionName | 标段名称 | string | string |
| └─ tunnelId | 隧道ID | integer(int32) | integer(int32) |
| └─ tunnelName | 隧道名称 | string | string |
| └─ tunnelCount | 隧道数量 | integer(int32) | integer(int32) |
| └─ siteCount | 工点数量 | integer(int32) | integer(int32) |
| └─ ironScienceProjectId | 项目ID | string | string |
| └─ ironScienceSectionId | 标段ID | string | string |
| └─ ironScienceTunnelId | 隧道ID | string | string |
| └─ workSiteCount | 已开工工点数量 | integer(int32) | integer(int32) |
| └─ mainSiteCount | 掌子面数量（去除洞门明洞工点） | integer(int32) | integer(int32) |
| └─ mainWorkSiteCount | 已开工掌子面 | integer(int32) | integer(int32) |
| └─ underConstructionMainWorkSiteCount | 在施掌子面 | integer(int32) | integer(int32) |
| └─ yesterdayMainWorkSiteCount | 昨日开工掌子面数量 | integer(int32) | integer(int32) |
| └─ lateMainSiteCount | 滞后掌子面 | integer(int32) | integer(int32) |
| └─ threeDayNoWorkMainSiteCount | 近三日无作业掌子面 | integer(int32) | integer(int32) |
| └─ yesterdayLen | 昨日进尺（米） | number(double) | number(double) |
| └─ monthLen | 月进尺（米） | number(double) | number(double) |
| └─ mainSiteAvgMonthWorkEfficiency | 掌子面平均月工效(m/月) | number(double) | number(double) |
| └─ mainTunnelDesignLen | 正洞隧道设计长度（米） | number(double) | number(double) |
| └─ mainTunnelActualLen | 正洞隧道累计进尺（米） | number(double) | number(double) |
| └─ fztunnelActualLen |  | number(double) | number(double) |
| └─ fztunnelDesignLen |  | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "projectId": 0, // 项目ID
      "sectionId": 0, // 标段ID
      "sectionName": "", // 标段名称
      "tunnelId": 0, // 隧道ID
      "tunnelName": "", // 隧道名称
      "tunnelCount": 0, // 隧道数量
      "siteCount": 0, // 工点数量
      "ironScienceProjectId": "", // 项目ID
      "ironScienceSectionId": "", // 标段ID
      "ironScienceTunnelId": "", // 隧道ID
      "workSiteCount": 0, // 已开工工点数量
      "mainSiteCount": 0, // 掌子面数量（去除洞门明洞工点）
      "mainWorkSiteCount": 0, // 已开工掌子面
      "underConstructionMainWorkSiteCount": 0, // 在施掌子面
      "yesterdayMainWorkSiteCount": 0, // 昨日开工掌子面数量
      "lateMainSiteCount": 0, // 滞后掌子面
      "threeDayNoWorkMainSiteCount": 0, // 近三日无作业掌子面
      "yesterdayLen": 0, // 昨日进尺（米）
      "monthLen": 0, // 月进尺（米）
      "mainSiteAvgMonthWorkEfficiency": 0, // 掌子面平均月工效(m/月)
      "mainTunnelDesignLen": 0, // 正洞隧道设计长度（米）
      "mainTunnelActualLen": 0, // 正洞隧道累计进尺（米）
      "fztunnelActualLen": 0,
      "fztunnelDesignLen": 0
    }
  ]
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
