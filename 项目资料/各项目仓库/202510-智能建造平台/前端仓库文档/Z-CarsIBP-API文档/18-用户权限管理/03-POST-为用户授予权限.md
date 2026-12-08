# 为用户授予权限

**接口地址**：`/znjz/ibp-service/api/permission/grant`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：为用户授予权限

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| userId | 用户ID | body | true | integer(int64) | integer(int64) |
| projectIds | 项目ID列表 | body | false | array | integer(int64) |
| sectionIds | 标段ID列表 | body | false | array | integer(int64) |
| siteIds | 工点ID列表 | body | false | array | integer(int64) |
| siteCodes | 工点编码 | body | false | array | string |
| permissionType | 权限类型(0-项目级,1-标段级,2-工点级) | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultString |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": ""
}
```

[返回目录](<../目录.md#tag-用户权限管理>)
