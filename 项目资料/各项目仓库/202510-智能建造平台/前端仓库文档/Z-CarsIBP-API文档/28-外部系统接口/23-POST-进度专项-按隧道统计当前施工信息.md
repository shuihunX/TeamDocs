# 进度专项-按隧道统计当前施工信息

**接口地址**：`/znjz/ibp-service/api/zndx/getTunnelConStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：进度专项的隧道点击弹窗详情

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
| 200 | OK | ResultJSONObject |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | object | object |
| └─ raw |  | object | object |
| └─ config |  | JSONConfig | JSONConfig |
| │ └─ keyComparator |  | object | object |
| │ └─ ignoreError |  | boolean | boolean |
| │ └─ ignoreCase |  | boolean | boolean |
| │ └─ dateFormat |  | string | string |
| │ └─ ignoreNullValue |  | boolean | boolean |
| │ └─ transientSupport |  | boolean | boolean |
| │ └─ stripTrailingZeros |  | boolean | boolean |
| │ └─ checkDuplicate |  | boolean | boolean |
| │ └─ writeLongAsString |  | boolean | boolean |
| │ └─ order |  | boolean | boolean |
| └─ empty |  | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "raw": "",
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
