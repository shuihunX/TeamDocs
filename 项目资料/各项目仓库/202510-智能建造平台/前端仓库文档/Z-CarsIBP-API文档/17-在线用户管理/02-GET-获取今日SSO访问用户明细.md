# 获取今日SSO访问用户明细

**接口地址**：`/znjz/ibp-service/api/auth/online/today/users`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据分组类型、项目ID或标段ID查询今日访问用户

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| groupType |  | query | false | string | string |
| projectId |  | query | true | integer(int64) | integer(int64) |
| sectionId |  | query | false | integer(int64) | integer(int64) |
| startTime |  | query | false | string(date-time) | string(date-time) |
| endTime |  | query | false | string(date-time) | string(date-time) |
| pageNum |  | query | false | integer(int32) | integer(int32) |
| pageSize |  | query | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultTodayVisitUserVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultTodayVisitUserVO | PageResultTodayVisitUserVO |
| └─ records | 数据列表 | array | TodayVisitUserVO |
| │ └─ serialNo | 序号 | integer(int32) | integer(int32) |
| │ └─ userId | 用户ID | integer(int64) | integer(int64) |
| │ └─ username | 用户名 | string | string |
| │ └─ realName | 姓名 | string | string |
| │ └─ phone | 手机号 | string | string |
| │ └─ email | 邮箱 | string | string |
| │ └─ status | 状态：0-正常，1-禁用 | integer(int32) | integer(int32) |
| │ └─ statusDesc | 状态描述 | string | string |
| │ └─ organizationDeptName | 组织部门 | string | string |
| │ └─ lastLoginTime | 今日最后访问时间 | string(date-time) | string(date-time) |
| │ └─ todayVisitTimes | 今日访问次数 | integer(int32) | integer(int32) |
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
        "serialNo": 0, // 序号
        "userId": 0, // 用户ID
        "username": "", // 用户名
        "realName": "", // 姓名
        "phone": "", // 手机号
        "email": "", // 邮箱
        "status": 0, // 状态：0-正常，1-禁用
        "statusDesc": "", // 状态描述
        "organizationDeptName": "", // 组织部门
        "lastLoginTime": "", // 今日最后访问时间
        "todayVisitTimes": 0 // 今日访问次数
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
