# 修改组织机构

**接口地址**：`/znjz/ibp-service/api/organization/update`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：修改组织机构

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id |  | body | false | integer(int64) | integer(int64) |
| proOrgName |  | body | true | string | string |
| parentId |  | body | false | integer(int64) | integer(int64) |
| grade |  | body | false | string | string |
| isLeaf |  | body | false | integer(int32) | integer(int32) |
| priority |  | body | false | integer(int32) | integer(int32) |
| pianquId |  | body | false | string | string |
| isRoot |  | body | false | integer(int32) | integer(int32) |
| nameAbbr |  | body | false | string | string |
| code |  | body | false | string | string |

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

[返回目录](<../目录.md#tag-组织机构管理>)
