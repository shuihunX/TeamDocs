# 获取在线用户列表

**接口地址**：`/znjz/ibp-service/api/auth/online/users`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：返回当前在线用户列表，包含登录IP、地址、累计登录次数

**请求参数**：

无

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListOnlineUserVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | OnlineUserVO |
| └─ userId | 用户ID | integer(int64) | integer(int64) |
| └─ username | 用户名 | string | string |
| └─ realName | 姓名 | string | string |
| └─ loginIp | 登录IP | string | string |
| └─ loginAddr | 登录地址 | string | string |
| └─ lastLoginTime | 最后登录时间 | string(date-time) | string(date-time) |
| └─ loginCount | 累计登录次数 | integer(int32) | integer(int32) |
| └─ orgName | 组织机构名称 | string | string |
| └─ deptName | 部门名称 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "userId": 0, // 用户ID
      "username": "", // 用户名
      "realName": "", // 姓名
      "loginIp": "", // 登录IP
      "loginAddr": "", // 登录地址
      "lastLoginTime": "", // 最后登录时间
      "loginCount": 0, // 累计登录次数
      "orgName": "", // 组织机构名称
      "deptName": "" // 部门名称
    }
  ]
}
```

[返回目录](<../目录.md#tag-在线用户管理>)
