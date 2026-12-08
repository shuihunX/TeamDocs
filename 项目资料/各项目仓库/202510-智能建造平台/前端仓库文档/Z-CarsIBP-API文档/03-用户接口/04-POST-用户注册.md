# 用户注册

**接口地址**：`/znjz/ibp-service/api/user/register`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：新用户注册接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| username | 用户名 | body | true | string | string |
| encryptedPassword | 密码 | body | true | string | string |
| phone | 手机号 | body | false | string | string |
| email | 邮箱 | body | false | string | string |
| realName | 真实姓名 | body | false | string | string |
| isTerminal | 是否终端用户 | body | false | integer(int32) | integer(int32) |
| userOrganizaition | 用户组织机构 | body | false | UserOrganizaitionDTO | UserOrganizaitionDTO |
| └─ organizationId |  |  | false | integer(int64) | integer(int64) |
| └─ departmentId |  |  | false | integer(int64) | integer(int64) |
| └─ orgCode |  |  | false | string | string |
| └─ deptCode |  |  | false | string | string |
| userRole | 用户角色 | body | false | UserRoleDTO | UserRoleDTO |
| └─ userId | 用户ID |  | true | integer(int64) | integer(int64) |
| └─ roleIds | 角色ID列表 |  | true | array | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultBoolean |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": false
}
```

[返回目录](<../目录.md#tag-用户接口>)
