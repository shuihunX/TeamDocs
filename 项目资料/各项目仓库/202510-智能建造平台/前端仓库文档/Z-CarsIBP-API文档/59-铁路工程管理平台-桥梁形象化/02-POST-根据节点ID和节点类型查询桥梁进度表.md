# 根据节点ID和节点类型查询桥梁进度表

**接口地址**：`/znjz/ibp-service/api/bridges/queryBridgeScheduleTable`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据节点ID和节点类型查询桥梁进度表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| nodeId | 节点ID | body | true | string | string |
| nodeType | 节点类型，3-项目，4-标段 | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultBridgeScheduleTableVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | BridgeScheduleTableVO | BridgeScheduleTableVO |
| └─ total | 总记录数 | integer(int32) | integer(int32) |
| └─ rows | 桥梁进度记录列表 | array | BridgeScheduleRowVO |
| │ └─ id | 桥梁ID | string | string |
| │ └─ name | 桥梁名称 | string | string |
| │ └─ finishNumber | 完成量类别，如实际、计划、占比(%)、超欠 | string | string |
| │ └─ yesterday4Zj | 昨日桩基完成量 | string | string |
| │ └─ currentMonth4Zj | 本月桩基完成量 | string | string |
| │ └─ currentYear4Zj | 本年桩基完成量 | string | string |
| │ └─ current4Zj | 累计桩基完成量 | string | string |
| │ └─ yesterday4Ct | 昨日承台完成量 | string | string |
| │ └─ currentMonth4Ct | 本月承台完成量 | string | string |
| │ └─ currentYear4Ct | 本年承台完成量 | string | string |
| │ └─ current4Ct | 累计承台完成量 | string | string |
| │ └─ yesterday4Ds | 昨日墩身完成量 | string | string |
| │ └─ currentMonth4Ds | 本月墩身完成量 | string | string |
| │ └─ currentYear4Ds | 本年墩身完成量 | string | string |
| │ └─ current4Ds | 累计墩身完成量 | string | string |
| │ └─ current4Tsjg | 累计特殊结构完成量 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "total": 0, // 总记录数
    "rows": [ // 桥梁进度记录列表
      {
        "id": "", // 桥梁ID
        "name": "", // 桥梁名称
        "finishNumber": "", // 完成量类别，如实际、计划、占比(%)、超欠
        "yesterday4Zj": "", // 昨日桩基完成量
        "currentMonth4Zj": "", // 本月桩基完成量
        "currentYear4Zj": "", // 本年桩基完成量
        "current4Zj": "", // 累计桩基完成量
        "yesterday4Ct": "", // 昨日承台完成量
        "currentMonth4Ct": "", // 本月承台完成量
        "currentYear4Ct": "", // 本年承台完成量
        "current4Ct": "", // 累计承台完成量
        "yesterday4Ds": "", // 昨日墩身完成量
        "currentMonth4Ds": "", // 本月墩身完成量
        "currentYear4Ds": "", // 本年墩身完成量
        "current4Ds": "", // 累计墩身完成量
        "current4Tsjg": "" // 累计特殊结构完成量
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-桥梁形象化>)
