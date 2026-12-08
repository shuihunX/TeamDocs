# 围岩量测-报警信息统计接口

**接口地址**：`/znjz/ibp-service/api/bp/rock-mass/staticsInfo`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：围岩量测-报警信息统计接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 节点id | body | true | string | string |
| type | 节点类型（type为2时统计项目；type为3时统计标段；type为4时统计工区；type为5时统计工点）必填 | body | true | integer(int32) | integer(int32) |
| starttime | 节点开始时间 | body | true | string | string |
| endtime | 节点结束时间 | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultStaticsInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 围岩量测-报警信息统计接口返回参数 | StaticsInfoVO | StaticsInfoVO |
| └─ nodeId | 节点ID | string | string |
| └─ nodeName | 节点名称 | string | string |
| └─ nodeType | 节点类型: 1-集团 2-分公司 3-项目部 4-工点 | integer(int32) | integer(int32) |
| └─ sdsl | 隧道数量 | integer(int32) | integer(int32) |
| └─ dmsl | 工点数量 | integer(int32) | integer(int32) |
| └─ cdsl | 断面数量 | integer(int32) | integer(int32) |
| └─ redbjwgbwcz | 红色报警未关闭未处置数量 | integer(int32) | integer(int32) |
| └─ redbjwgbycz | 红色报警未关闭已处置数量 | integer(int32) | integer(int32) |
| └─ redbjygb | 红色报警已关闭数量 | integer(int32) | integer(int32) |
| └─ redbjxj | 红色报警小计 | integer(int32) | integer(int32) |
| └─ yellowbjwgbwcz | 黄色报警未关闭未处置数量 | integer(int32) | integer(int32) |
| └─ yellowbjwgbycz | 黄色报警未关闭已处置数量 | integer(int32) | integer(int32) |
| └─ yellowbjygb | 黄色报警已关闭数量 | integer(int32) | integer(int32) |
| └─ yellowbjxj | 黄色报警小计 | integer(int32) | integer(int32) |
| └─ hj | 报警数量合计 | integer(int32) | integer(int32) |
| └─ wylcstat | 子集节点集合 | array | object |
| └─ refreshTime | 业务返回当前系统时间 | string | string |
| └─ extData | 其他数据 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 围岩量测-报警信息统计接口返回参数
    "nodeId": "", // 节点ID
    "nodeName": "", // 节点名称
    "nodeType": 0, // 节点类型: 1-集团 2-分公司 3-项目部 4-工点
    "sdsl": 0, // 隧道数量
    "dmsl": 0, // 工点数量
    "cdsl": 0, // 断面数量
    "redbjwgbwcz": 0, // 红色报警未关闭未处置数量
    "redbjwgbycz": 0, // 红色报警未关闭已处置数量
    "redbjygb": 0, // 红色报警已关闭数量
    "redbjxj": 0, // 红色报警小计
    "yellowbjwgbwcz": 0, // 黄色报警未关闭未处置数量
    "yellowbjwgbycz": 0, // 黄色报警未关闭已处置数量
    "yellowbjygb": 0, // 黄色报警已关闭数量
    "yellowbjxj": 0, // 黄色报警小计
    "hj": 0, // 报警数量合计
    "wylcstat": [ // 子集节点集合
      ""
    ],
    "refreshTime": "2024-01-15 14:30:00", // 业务返回当前系统时间
    "extData": 0 // 其他数据
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-围岩量测接口>)
