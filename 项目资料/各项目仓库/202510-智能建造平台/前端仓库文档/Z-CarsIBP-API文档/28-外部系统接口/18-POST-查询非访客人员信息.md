# 查询非访客人员信息

**接口地址**：`/znjz/ibp-service/api/zndx/listNonVisitorPersons`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按项目/标段/工点查询非访客人员信息，数据在 sbgl 数据库

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目Id | body | false | string | string |
| sectionId | 标段Id | body | false | string | string |
| siteId | 工点Id | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultJSONArray |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "config": {
      "keyComparator": "",
      "ignoreError": false,
      "ignoreCase": false,
      "dateFormat": "",
      "ignoreNullValue": false,
      "transientSupport": false,
      "stripTrailingZeros": false,
      "checkDuplicate": false,
      "writeLongAsString": false,
      "order": false
    },
    "empty": false
  }
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
