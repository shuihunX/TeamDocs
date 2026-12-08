# POST /internal/gateway/auth/sso-cars/sync

**接口地址**：`/znjz/ibp-service/internal/gateway/auth/sso-cars/sync`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：无

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| uid |  | body | false | string | string |
| uname |  | body | false | string | string |
| udep |  | body | false | string | string |
| timestamp |  | body | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultGatewayAuthUserVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | GatewayAuthUserVO | GatewayAuthUserVO |
| └─ userId |  | string | string |
| └─ username |  | string | string |
| └─ realName |  | string | string |
| └─ authSource |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "userId": "",
    "username": "",
    "realName": "",
    "authSource": ""
  }
}
```

[返回目录](<../目录.md#tag-gateway-internal-auth-controller>)
