# 分页查询用户列表

**接口地址**：`/znjz/ibp-service/api/user/user-list`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页获取用户列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| userPageQuery | 用户分页查询参数 | query | true | UserPageQuery | UserPageQuery |
| └─ pageNum | 页码，从1开始 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页数量 |  | false | integer(int32) | integer(int32) |
| └─ orderBy | 排序字段 |  | false | string | string |
| └─ isAsc | 是否升序排序 |  | false | boolean | boolean |
| └─ username |  |  | false | string | string |
| └─ realName |  |  | false | string | string |
| └─ isTerminal |  |  | false | integer(int32) | integer(int32) |
| └─ status |  |  | false | integer(int32) | integer(int32) |
| └─ organizationId |  |  | false | integer(int64) | integer(int64) |
| └─ departmentId |  |  | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultUserInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultUserInfoVO | PageResultUserInfoVO |
| └─ records | 数据列表 | array | UserInfoVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id | 用户Id | integer(int64) | integer(int64) |
| │ └─ username | 用户名 | string | string |
| │ └─ realName | 昵称 | string | string |
| │ └─ phone | 电话号码 | string | string |
| │ └─ email | 邮箱 | string | string |
| │ └─ status | 用户状态：0-正常，1-禁用 | integer(int32) | integer(int32) |
| │ └─ statusDesc | 状态描述 | string | string |
| │ └─ isSystem | 是否管理员 | integer(int32) | integer(int32) |
| │ └─ isSuperAdmin | 是否超级管理员：1-是，0-否 | integer(int32) | integer(int32) |
| │ └─ lastLoginTime | 最后登录时间 | string(date-time) | string(date-time) |
| │ └─ userOrganization |  | UserOrganizationVO | UserOrganizationVO |
| │ │ └─ organizationId |  | integer(int64) | integer(int64) |
| │ │ └─ departmentId |  | integer(int64) | integer(int64) |
| │ │ └─ organizationName |  | string | string |
| │ │ └─ departmentName |  | string | string |
| │ └─ type |  | integer(int32) | integer(int32) |
| │ └─ userProjectList |  | array | UserProjectVO |
| │ │ └─ projectId |  | integer(int64) | integer(int64) |
| │ │ └─ projectName |  | string | string |
| │ │ └─ isExternalLink |  | integer(int32) | integer(int32) |
| │ │ └─ userSectionList |  | array | UserSectionVO |
| │ │ │ └─ projectId |  | integer(int64) | integer(int64) |
| │ │ │ └─ containerTypeId |  | string | string |
| │ │ │ └─ sectionId |  | integer(int64) | integer(int64) |
| │ │ │ └─ sectionName |  | string | string |
| │ └─ roles |  | array | UserRoleVO |
| │ │ └─ userId | 用户ID | integer(int64) | integer(int64) |
| │ │ └─ roleId | 角色ID | integer(int64) | integer(int64) |
| │ │ └─ roleName | 角色名 | string | string |
| │ │ └─ roleCode | 角色编码 | string | string |
| │ └─ userPermissions |  | array | string |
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
        "id": 0, // 用户Id
        "username": "", // 用户名
        "realName": "", // 昵称
        "phone": "", // 电话号码
        "email": "", // 邮箱
        "status": 0, // 用户状态：0-正常，1-禁用
        "statusDesc": "", // 状态描述
        "isSystem": 0, // 是否管理员
        "isSuperAdmin": 0, // 是否超级管理员：1-是，0-否
        "lastLoginTime": "", // 最后登录时间
        "userOrganization": {
          "organizationId": 0,
          "departmentId": 0,
          "organizationName": "",
          "departmentName": ""
        },
        "type": 0,
        "userProjectList": [
          {
            "projectId": 0,
            "projectName": "",
            "isExternalLink": 0,
            "userSectionList": [
              {
                "projectId": 0,
                "containerTypeId": "",
                "sectionId": 0,
                "sectionName": ""
              }
            ]
          }
        ],
        "roles": [
          {
            "userId": 0, // 用户ID
            "roleId": 0, // 角色ID
            "roleName": "", // 角色名
            "roleCode": "" // 角色编码
          }
        ],
        "userPermissions": [
          ""
        ]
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

[返回目录](<../目录.md#tag-用户接口>)
