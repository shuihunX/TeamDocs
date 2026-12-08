# 按组织ID获取权限控制

**接口地址**：`/znjz/ibp-service/api/perm-control/controls/org/{organizationId}`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：按组织ID获取权限控制

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| organizationId |  | path | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListPermControlVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | PermControlVO |
| └─ permCode | 权限标识 | string | string |
| └─ permName | 权限名称 | string | string |
| └─ controlType | 控制类型(1-隐藏,2-禁用) | integer(int32) | integer(int32) |
| └─ controlTypeName | 控制类型名称 | string | string |
| └─ source | 来源(org-组织,role-角色) | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "permCode": "", // 权限标识
      "permName": "", // 权限名称
      "controlType": 0, // 控制类型(1-隐藏,2-禁用)
      "controlTypeName": "", // 控制类型名称
      "source": "" // 来源(org-组织,role-角色)
    }
  ]
}
```

[返回目录](<../目录.md#tag-权限控制配置>)
