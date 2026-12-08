# 更新角色

**接口地址**：`/znjz/ibp-service/api/role/{id}`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：更新角色

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id |  | body | false | integer(int64) | integer(int64) |
| name | 角色名称 | body | true | string | string |
| code | 角色编码 | body | true | string | string |
| system | 是否超级管理员 | body | false | integer(int32) | integer(int32) |
| isDevice | 是否设备传输商 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultRoleVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 角色信息 | RoleVO | RoleVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id | 角色ID | integer(int64) | integer(int64) |
| └─ name | 角色名称 | string | string |
| └─ code | 角色编码 | string | string |
| └─ system | 是否超级管理员 | integer(int32) | integer(int32) |
| └─ isDevice | 是否设备传输商 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 角色信息
    "createTime": "", // 创建时间
    "updateTime": "", // 修改时间
    "id": 0, // 角色ID
    "name": "", // 角色名称
    "code": "", // 角色编码
    "system": 0, // 是否超级管理员
    "isDevice": 0 // 是否设备传输商
  }
}
```

[返回目录](<../目录.md#tag-角色管理>)
