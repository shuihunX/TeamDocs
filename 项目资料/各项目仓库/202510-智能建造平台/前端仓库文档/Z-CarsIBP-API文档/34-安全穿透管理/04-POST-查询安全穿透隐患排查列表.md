# 查询安全穿透隐患排查列表

**接口地址**：`/znjz/ibp-service/api/secure/penetration/aqcts/hazard/check/list`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：转发 AQCTS 隐患排查列表查询接口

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
| 200 | OK | ResultObject |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": ""
}
```

[返回目录](<../目录.md#tag-安全穿透管理>)
