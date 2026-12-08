# 获取用户数据权限范围

**接口地址**：`/znjz/ibp-service/api/permission/scope/{userId}`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取用户数据权限范围

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| userId |  | path | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultUserDataScopeVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 用户数据权限范围 | UserDataScopeVO | UserDataScopeVO |
| └─ userId | 用户ID | integer(int64) | integer(int64) |
| └─ isSuperAdmin | 是否超管(1-是,0-否) | integer(int32) | integer(int32) |
| └─ projectIds | 可访问的项目ID列表 | array | integer(int64) |
| └─ sectionIds | 可访问的标段ID列表 | array | integer(int64) |
| └─ siteIds | 可访问的工点ID列表 | array | integer(int64) |
| └─ siteCodes | 可访问的工点编码 | array | string |
| └─ permissionType | 类型 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 用户数据权限范围
    "userId": 0, // 用户ID
    "isSuperAdmin": 0, // 是否超管(1-是,0-否)
    "projectIds": [ // 可访问的项目ID列表
      0
    ],
    "sectionIds": [ // 可访问的标段ID列表
      0
    ],
    "siteIds": [ // 可访问的工点ID列表
      0
    ],
    "siteCodes": [ // 可访问的工点编码
      ""
    ],
    "permissionType": 0 // 类型
  }
}
```

[返回目录](<../目录.md#tag-用户权限管理>)
