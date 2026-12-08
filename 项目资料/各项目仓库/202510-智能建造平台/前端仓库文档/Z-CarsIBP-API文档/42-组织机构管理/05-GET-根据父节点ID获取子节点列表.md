# 根据父节点ID获取子节点列表

**接口地址**：`/znjz/ibp-service/api/organization/children/{parentId}`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据父节点ID获取子节点列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| parentId |  | path | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListOrganizationVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | OrganizationVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id |  | integer(int64) | integer(int64) |
| └─ proOrgName |  | string | string |
| └─ parentId |  | integer(int64) | integer(int64) |
| └─ grade |  | string | string |
| └─ isLeaf |  | integer(int32) | integer(int32) |
| └─ priority |  | integer(int32) | integer(int32) |
| └─ pianquId |  | string | string |
| └─ isRoot |  | integer(int32) | integer(int32) |
| └─ nameAbbr |  | string | string |
| └─ code |  | string | string |
| └─ dictLabel |  | string | string |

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
      "id": 0,
      "proOrgName": "",
      "parentId": 0,
      "grade": "",
      "isLeaf": 0,
      "priority": 0,
      "pianquId": "",
      "isRoot": 0,
      "nameAbbr": "",
      "code": "",
      "dictLabel": ""
    }
  ]
}
```

[返回目录](<../目录.md#tag-组织机构管理>)
