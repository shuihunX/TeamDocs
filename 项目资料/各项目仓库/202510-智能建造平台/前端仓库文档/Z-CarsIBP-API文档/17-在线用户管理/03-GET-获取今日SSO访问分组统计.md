# 获取今日SSO访问分组统计

**接口地址**：`/znjz/ibp-service/api/auth/online/today/groups`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：按施工标段和建设单位项目分组返回今日访问人数

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |
| sectionId |  | query | false | integer(int64) | integer(int64) |
| startTime |  | query | false | string(date-time) | string(date-time) |
| endTime |  | query | false | string(date-time) | string(date-time) |
| pageNum |  | query | false | integer(int32) | integer(int32) |
| pageSize |  | query | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultTodayVisitGroupVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultTodayVisitGroupVO | PageResultTodayVisitGroupVO |
| └─ records | 数据列表 | array | TodayVisitGroupVO |
| │ └─ groupType | 分组类型：SECTION-施工标段，PROJECT-建设单位 | string | string |
| │ └─ unitTypeName | 单位类型名称 | string | string |
| │ └─ organizationId | 组织机构ID | integer(int64) | integer(int64) |
| │ └─ organizationName | 组织机构名称 | string | string |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ projectName | 项目名称 | string | string |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称，建设单位分组为空 | string | string |
| │ └─ visitUserCount | 访问人数数量 | integer(int32) | integer(int32) |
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
        "groupType": "", // 分组类型：SECTION-施工标段，PROJECT-建设单位
        "unitTypeName": "", // 单位类型名称
        "organizationId": 0, // 组织机构ID
        "organizationName": "", // 组织机构名称
        "projectId": 0, // 项目ID
        "projectName": "", // 项目名称
        "sectionId": 0, // 标段ID
        "sectionName": "", // 标段名称，建设单位分组为空
        "visitUserCount": 0 // 访问人数数量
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

[返回目录](<../目录.md#tag-在线用户管理>)
