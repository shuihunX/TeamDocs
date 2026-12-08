# 获取菜单配置

**接口地址**：`/znjz/ibp-service/api/organization-menu/{organizationId}`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取组织机构已配置和未配置的菜单列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| organizationId |  | path | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultOrganizationMenuVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 组织机构菜单配置VO | OrganizationMenuVO | OrganizationMenuVO |
| └─ configuredMenuIds | 已配置的菜单ID列表 | array | integer(int64) |
| └─ unconfiguredMenuIds | 未配置的菜单ID列表 | array | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 组织机构菜单配置VO
    "configuredMenuIds": [ // 已配置的菜单ID列表
      0
    ],
    "unconfiguredMenuIds": [ // 未配置的菜单ID列表
      0
    ]
  }
}
```

[返回目录](<../目录.md#tag-组织机构菜单配置>)
