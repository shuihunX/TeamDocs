# 重置密码

**接口地址**：`/znjz/ibp-service/api/user/{userId}/reset-password`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：管理员重置用户密码，后台自动生成随机密码

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| userId |  | path | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultResetPasswordVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 重置密码响应对象 | ResetPasswordVO | ResetPasswordVO |
| └─ userId | 用户ID | integer(int64) | integer(int64) |
| └─ newPassword | 新密码（明文，仅此次返回） | string | string |
| └─ message | 提示信息 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 重置密码响应对象
    "userId": 0, // 用户ID
    "newPassword": "", // 新密码（明文，仅此次返回）
    "message": "" // 提示信息
  }
}
```

[返回目录](<../目录.md#tag-用户接口>)
