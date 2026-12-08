# 绑定微信和平台账号

**接口地址**：`/znjz/ibp-service/internal/gateway/mini/bind`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据 openId 和平台账号建立绑定关系，平台账号不存在或不满足绑定策略时不允许绑定。

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| appId | 微信小程序appId | body | true | string | string |
| openId | 微信用户openId | body | true | string | string |
| unionId | 微信开放平台unionId，未绑定开放平台时可能为空 | body | false | string | string |
| channelType | 微信渠道类型；枚举：MINI_PROGRAM、OFFICIAL_ACCOUNT | body | false | string | string |
| username | 平台用户账号，绑定前会先校验账号是否存在 | body | true | string | string |
| accountType | 兼容旧版请求字段，后端不再使用该值，账号类型将根据用户信息自动确定；枚举：PROJECT_PLATFORM、LOCAL_ADMIN | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultWechatMiniAuthVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 微信小程序认证绑定结果 | WechatMiniAuthVO | WechatMiniAuthVO |
| └─ bound | 是否已经绑定平台账号 | boolean | boolean |
| └─ openId | 当前微信openId | string | string |
| └─ unionId | 当前微信unionId | string | string |
| └─ channelType | 微信渠道类型 | string | string |
| └─ bindId | 绑定记录ID，未绑定时为空 | integer(int64) | integer(int64) |
| └─ accountType | 账号类型：PROJECT_PLATFORM-工程管理平台账号，LOCAL_ADMIN-本系统管理员账号 | string | string |
| └─ authUser | 网关签发token所需的最小用户信息，未绑定时为空 | GatewayAuthUserVO | GatewayAuthUserVO |
| │ └─ userId |  | string | string |
| │ └─ username |  | string | string |
| │ └─ realName |  | string | string |
| │ └─ authSource |  | string | string |
| └─ userInfo | 前端渲染所需的用户资料，未绑定时为空 | UserInfoVO | UserInfoVO |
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
| └─ permissions | 前端菜单、按钮控制权限，未绑定时为空数组 | array | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 微信小程序认证绑定结果
    "bound": true, // 是否已经绑定平台账号
    "openId": "oUpF8uMuAJO_M2pxb1Q9zNjWeS6o", // 当前微信openId
    "unionId": "o6_bmasdasdsad6_2sgVt7hMZOPfL", // 当前微信unionId
    "channelType": "MINI_PROGRAM", // 微信渠道类型
    "bindId": 2062400000000000001, // 绑定记录ID，未绑定时为空
    "accountType": "PROJECT_PLATFORM", // 账号类型：PROJECT_PLATFORM-工程管理平台账号，LOCAL_ADMIN-本系统管理员账号
    "authUser": { // 网关签发token所需的最小用户信息，未绑定时为空
      "userId": "",
      "username": "",
      "realName": "",
      "authSource": ""
    },
    "userInfo": { // 前端渲染所需的用户资料，未绑定时为空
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
    },
    "permissions": [ // 前端菜单、按钮控制权限，未绑定时为空数组
      ""
    ]
  }
}
```

[返回目录](<../目录.md#tag-微信小程序认证>)
