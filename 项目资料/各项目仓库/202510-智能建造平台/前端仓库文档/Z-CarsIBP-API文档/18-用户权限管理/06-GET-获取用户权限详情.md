# 获取用户权限详情

**接口地址**：`/znjz/ibp-service/api/permission/detail/{userId}`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取用户权限详情

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| userId |  | path | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultUserPermissionVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 用户权限VO | UserPermissionVO | UserPermissionVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id | 主键ID | integer(int64) | integer(int64) |
| └─ userId | 用户ID | integer(int64) | integer(int64) |
| └─ username | 用户名 | string | string |
| └─ realName | 真实姓名 | string | string |
| └─ projectIds | 项目ID列表 | array | integer(int64) |
| └─ sectionIds | 标段ID列表 | array | integer(int64) |
| └─ siteIds | 可访问的工点ID列表 | array | integer(int64) |
| └─ siteCodes | 工点编码 | array | string |
| └─ permissionType | 权限类型(0-基于组织机构自动授权,1-手动指定) | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 用户权限VO
    "createTime": "", // 创建时间
    "updateTime": "", // 修改时间
    "id": 0, // 主键ID
    "userId": 0, // 用户ID
    "username": "", // 用户名
    "realName": "", // 真实姓名
    "projectIds": [ // 项目ID列表
      0
    ],
    "sectionIds": [ // 标段ID列表
      0
    ],
    "siteIds": [ // 可访问的工点ID列表
      0
    ],
    "siteCodes": [ // 工点编码
      ""
    ],
    "permissionType": 0 // 权限类型(0-基于组织机构自动授权,1-手动指定)
  }
}
```

[返回目录](<../目录.md#tag-用户权限管理>)
