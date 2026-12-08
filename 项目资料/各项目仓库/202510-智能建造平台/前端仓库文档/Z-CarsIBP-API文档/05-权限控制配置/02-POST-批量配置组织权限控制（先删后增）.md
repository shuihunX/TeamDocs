# 批量配置组织权限控制（先删后增）

**接口地址**：`/znjz/ibp-service/api/perm-control/org/batch-config`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：批量配置组织权限控制（先删后增）

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| organizationId |  | query | true | integer(int64) | integer(int64) |
| body |  | body | true | array | PermControlVO |
| └─ permCode | 权限标识 |  | false | string | string |
| └─ permName | 权限名称 |  | false | string | string |
| └─ controlType | 控制类型(1-隐藏,2-禁用) |  | false | integer(int32) | integer(int32) |
| └─ controlTypeName | 控制类型名称 |  | false | string | string |
| └─ source | 来源(org-组织,role-角色) |  | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultVoid |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": ""
}
```

[返回目录](<../目录.md#tag-权限控制配置>)
