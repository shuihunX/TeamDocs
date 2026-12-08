# 查询项目、构筑物或标段完成量

**接口地址**：`/znjz/ibp-service/api/bridges/queryFinishTab`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：查询项目、构筑物或标段完成量

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| nodeId | 节点ID | body | true | string | string |
| nodeType | 节点类型，3-项目，4-标段 | body | true | string | string |
| pageNum | 页码 | body | true | string | string |
| pageSize | 每页条数 | body | true | string | string |
| buildName | 构筑物名称，支持模糊查询 | body | false | string | string |
| pierOrSsName | 墩或特殊结构名称，支持模糊查询 | body | false | string | string |
| gjName | 构件名称，支持模糊查询 | body | false | string | string |
| date | 完成日期，格式：yyyy-MM-dd | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultBridgeFinishTabVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | BridgeFinishTabVO | BridgeFinishTabVO |
| └─ total | 总记录数 | integer(int32) | integer(int32) |
| └─ rows | 完成量记录列表 | array | BridgeFinishTabRowVO |
| │ └─ bdname | 标段名称 | string | string |
| │ └─ gzwname | 构筑物名称 | string | string |
| │ └─ piername | 墩或特殊结构名称 | string | string |
| │ └─ name | 构件名称 | string | string |
| │ └─ finishdate | 完成日期 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "total": 0, // 总记录数
    "rows": [ // 完成量记录列表
      {
        "bdname": "", // 标段名称
        "gzwname": "", // 构筑物名称
        "piername": "", // 墩或特殊结构名称
        "name": "", // 构件名称
        "finishdate": "" // 完成日期
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-桥梁形象化>)
