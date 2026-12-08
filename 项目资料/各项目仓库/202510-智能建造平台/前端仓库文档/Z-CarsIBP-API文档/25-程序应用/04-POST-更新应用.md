# 更新应用

**接口地址**：`/znjz/ibp-service/api/application/update`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：更新应用信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 应用ID（主键） | body | false | integer(int64) | integer(int64) |
| appName | 应用名称 | body | true | string | string |
| appId | 应用标识（appId） | body | true | string | string |
| appSecret | 应用密钥（appSecret），不传则自动生成SM4密钥 | body | false | string | string |
| status | 状态（0-禁用，1-启用） | body | true | integer(int32) | integer(int32) |
| ipWhitelist | IP白名单 | body | false | string | string |
| regionBlacklist | 地区白名单(逗号分隔，为空则不限制地区，有值则只允许配置地区访问) | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultApplicationVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 应用VO | ApplicationVO | ApplicationVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id | 应用ID | integer(int64) | integer(int64) |
| └─ appName | 应用名称 | string | string |
| └─ appId | 应用标识（appId） | string | string |
| └─ appSecret | 应用密钥（appSecret） | string | string |
| └─ status | 状态（0-禁用，1-启用） | integer(int32) | integer(int32) |
| └─ isOwned | 是否自身应用 | integer(int32) | integer(int32) |
| └─ ipWhitelist | IP白名单(逗号分隔) | string | string |
| └─ regionBlacklist | 地区白名单(逗号分隔，为空则不限制地区，有值则只允许配置地区访问) | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 应用VO
    "createTime": "", // 创建时间
    "updateTime": "", // 修改时间
    "id": 0, // 应用ID
    "appName": "", // 应用名称
    "appId": "", // 应用标识（appId）
    "appSecret": "", // 应用密钥（appSecret）
    "status": 0, // 状态（0-禁用，1-启用）
    "isOwned": 0, // 是否自身应用
    "ipWhitelist": "", // IP白名单(逗号分隔)
    "regionBlacklist": "" // 地区白名单(逗号分隔，为空则不限制地区，有值则只允许配置地区访问)
  }
}
```

[返回目录](<../目录.md#tag-程序应用>)
