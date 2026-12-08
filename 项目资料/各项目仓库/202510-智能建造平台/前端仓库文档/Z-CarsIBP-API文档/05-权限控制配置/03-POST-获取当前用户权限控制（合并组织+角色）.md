# 获取当前用户权限控制（合并组织+角色）

**接口地址**：`/znjz/ibp-service/api/perm-control/current-user`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：获取当前用户权限控制（合并组织+角色）

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| userId | 用户ID | body | false | integer(int64) | integer(int64) |
| orgId | 组织ID | body | false | integer(int64) | integer(int64) |
| roleIds | 角色ID | body | false | array | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListString |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    ""
  ]
}
```

[返回目录](<../目录.md#tag-权限控制配置>)
