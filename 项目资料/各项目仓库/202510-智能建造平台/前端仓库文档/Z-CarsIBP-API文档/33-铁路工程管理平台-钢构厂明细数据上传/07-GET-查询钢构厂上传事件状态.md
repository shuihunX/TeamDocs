# 查询钢构厂上传事件状态

**接口地址**：`/znjz/ibp-service/api/ssf/uploadEventStatus/{eventId}`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：查询钢构厂上传事件状态

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| eventId |  | path | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSsfUploadEventStatusVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 钢构厂上传事件处理状态 | SsfUploadEventStatusVO | SsfUploadEventStatusVO |
| └─ eventId |  | integer(int64) | integer(int64) |
| └─ eventType |  | string | string |
| └─ businessKey |  | string | string |
| └─ status |  | string | string |
| └─ errorMessage |  | string | string |
| └─ retryCount |  | integer(int32) | integer(int32) |
| └─ createTime |  | string(date-time) | string(date-time) |
| └─ updateTime |  | string(date-time) | string(date-time) |
| └─ waitingDependencies | 尚未满足的前置依赖 | array | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 钢构厂上传事件处理状态
    "eventId": 0,
    "eventType": "",
    "businessKey": "",
    "status": "",
    "errorMessage": "",
    "retryCount": 0,
    "createTime": "",
    "updateTime": "",
    "waitingDependencies": [ // 尚未满足的前置依赖
      ""
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂明细数据上传>)
