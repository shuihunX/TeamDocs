# 查询所有角色

**接口地址**：`/znjz/ibp-service/api/role/list`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：查询所有角色

**请求参数**：

无

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListRoleVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | RoleVO |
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
  "data": [
    {
      "createTime": "", // 创建时间
      "updateTime": "", // 修改时间
      "id": 0, // 角色ID
      "name": "", // 角色名称
      "code": "", // 角色编码
      "system": 0, // 是否超级管理员
      "isDevice": 0 // 是否设备传输商
    }
  ]
}
```

[返回目录](<../目录.md#tag-角色管理>)
