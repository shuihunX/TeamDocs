# 分页查询组织机构

**接口地址**：`/znjz/ibp-service/api/organization/page`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页查询组织机构

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| query |  | query | true | OrganizationPageQuery | OrganizationPageQuery |
| └─ pageNum | 页码，从1开始 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页数量 |  | false | integer(int32) | integer(int32) |
| └─ orderBy | 排序字段 |  | false | string | string |
| └─ isAsc | 是否升序排序 |  | false | boolean | boolean |
| └─ proOrgName |  |  | false | string | string |
| └─ parentId |  |  | false | integer(int64) | integer(int64) |
| └─ grade |  |  | false | string | string |
| └─ isRoot |  |  | false | integer(int32) | integer(int32) |
| └─ code |  |  | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultOrganizationVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultOrganizationVO | PageResultOrganizationVO |
| └─ records | 数据列表 | array | OrganizationVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id |  | integer(int64) | integer(int64) |
| │ └─ proOrgName |  | string | string |
| │ └─ parentId |  | integer(int64) | integer(int64) |
| │ └─ grade |  | string | string |
| │ └─ isLeaf |  | integer(int32) | integer(int32) |
| │ └─ priority |  | integer(int32) | integer(int32) |
| │ └─ pianquId |  | string | string |
| │ └─ isRoot |  | integer(int32) | integer(int32) |
| │ └─ nameAbbr |  | string | string |
| │ └─ code |  | string | string |
| │ └─ dictLabel |  | string | string |
| └─ total | 总记录数 | integer(int64) | integer(int64) |
| └─ pageNum | 当前页码 | integer(int64) | integer(int64) |
| └─ pageSize | 每页数量 | integer(int64) | integer(int64) |
| └─ totalPages | 总页数 | integer(int64) | integer(int64) |
| └─ hasPrevious | 是否有上一页 | boolean | boolean |
| └─ hasNext | 是否有下一页 | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页响应结果
    "records": [ // 数据列表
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
    ],
    "total": 0, // 总记录数
    "pageNum": 0, // 当前页码
    "pageSize": 0, // 每页数量
    "totalPages": 0, // 总页数
    "hasPrevious": false, // 是否有上一页
    "hasNext": false // 是否有下一页
  }
}
```

[返回目录](<../目录.md#tag-组织机构管理>)
