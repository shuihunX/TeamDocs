# 查询部门列表

**接口地址**：`/znjz/ibp-service/api/department/list`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据组织ID和父部门ID懒加载查询部门列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| queryDTO | 部门查询条件DTO | query | true | DepartmentQueryDTO | DepartmentQueryDTO |
| └─ organizationId | 所属组织ID |  | false | integer(int64) | integer(int64) |
| └─ parentId | 父部门ID |  | false | integer(int64) | integer(int64) |
| └─ deptName | 部门名称 |  | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListDepartmentVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | DepartmentVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id | 部门ID | integer(int64) | integer(int64) |
| └─ deptName | 部门名称 | string | string |
| └─ parentId | 父部门ID | integer(int64) | integer(int64) |
| └─ organizationId | 所属组织ID | integer(int64) | integer(int64) |
| └─ nameAbbr | 部门简称 | string | string |
| └─ isLeaf | 是否为叶子节点 | integer(int32) | integer(int32) |
| └─ priority | 显示优先级 | integer(int32) | integer(int32) |
| └─ type | 部门类型 | string | string |
| └─ grade | 部门等级 | string | string |
| └─ gradeName |  | string | string |
| └─ code |  | string | string |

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
      "id": 0, // 部门ID
      "deptName": "", // 部门名称
      "parentId": 0, // 父部门ID
      "organizationId": 0, // 所属组织ID
      "nameAbbr": "", // 部门简称
      "isLeaf": 0, // 是否为叶子节点
      "priority": 0, // 显示优先级
      "type": "", // 部门类型
      "grade": "", // 部门等级
      "gradeName": "",
      "code": ""
    }
  ]
}
```

[返回目录](<../目录.md#tag-部门管理>)
