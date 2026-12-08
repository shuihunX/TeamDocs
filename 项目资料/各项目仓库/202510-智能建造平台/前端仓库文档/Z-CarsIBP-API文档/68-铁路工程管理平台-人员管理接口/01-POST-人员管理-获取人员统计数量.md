# 人员管理-获取人员统计数量

**接口地址**：`/znjz/ibp-service/api/PerMage/statUsersByProjectIdGroupBySegment`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：人员管理-获取人员统计数量

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | false | string | string |
| segmentId | 标段ID | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListPersonStatsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | PersonStatsVO |
| └─ segmentId | 标段Id | string | string |
| └─ segmentName | 标段名称 | string | string |
| └─ manager | 管理人员数量 | integer(int32) | integer(int32) |
| └─ worker | 作业人员数量 | integer(int32) | integer(int32) |
| └─ historyExitTimes | 作业人员累计退场次数 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "segmentId": 1000000000001230306, // 标段Id
      "segmentName": "成渝中线监理5标", // 标段名称
      "manager": 0, // 管理人员数量
      "worker": 0, // 作业人员数量
      "historyExitTimes": 0 // 作业人员累计退场次数
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员管理接口>)
