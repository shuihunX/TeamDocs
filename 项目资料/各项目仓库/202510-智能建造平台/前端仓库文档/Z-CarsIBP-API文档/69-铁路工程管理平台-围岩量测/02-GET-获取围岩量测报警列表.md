# 获取围岩量测报警列表

**接口地址**：`/znjz/ibp-service/api/wylc/getAlertList`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据项目树编码和层级查询报警信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| fcode | 项目树中的 fcode 字段 | query | true | string | string |
| flevel | 项目树中的 flevel 字段 | query | true | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListBpWylcAlertVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | BpWylcAlertVo |
| └─ alertId | 报警 ID | string | string |
| └─ csecId | 断面 ID | string | string |
| └─ csecName | 断面名称 | string | string |
| └─ alertType | 报警类型 | string | string |
| └─ pointType | 测点类型 | string | string |
| └─ pointAlias | 测点别名 | string | string |
| └─ surveyTime | 测量时间 | string | string |
| └─ alertLevel | 报警等级 | integer(int32) | integer(int32) |
| └─ cumu | 累计值 | string | string |
| └─ speed | 变化速率 | string | string |
| └─ alertStatus | 报警处置状态 | string | string |
| └─ sheetid | 报表 ID | string | string |
| └─ fname | 工点名称 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "alertId": "", // 报警 ID
      "csecId": "", // 断面 ID
      "csecName": "", // 断面名称
      "alertType": "", // 报警类型
      "pointType": "", // 测点类型
      "pointAlias": "", // 测点别名
      "surveyTime": "", // 测量时间
      "alertLevel": 0, // 报警等级
      "cumu": "", // 累计值
      "speed": "", // 变化速率
      "alertStatus": "", // 报警处置状态
      "sheetid": "", // 报表 ID
      "fname": "" // 工点名称
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-围岩量测>)
