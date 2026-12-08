# 根据项目组织ID获取用户信息列表

**接口地址**：`/znjz/ibp-service/api/bp/user/info/byProOrgId/{proOrgId}`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据项目组织ID获取用户信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| proOrgId |  | path | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListUserInfoByProOrgIdVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | UserInfoByProOrgIdVO |
| └─ usrid | 用户ID | string | string |
| └─ usrname | 用户名 | string | string |
| └─ account | 账号 | string | string |
| └─ deptid | 部门ID | string | string |
| └─ deptname | 部门名称 | string | string |
| └─ proorgid | 项目组织ID | string | string |
| └─ proorgname | 项目组织名称 | string | string |
| └─ usertype | 用户类型 | integer(int32) | integer(int32) |
| └─ grade | 等级 | string | string |
| └─ personnelidcardno | 身份证号码 | string | string |
| └─ mobilePhone | 手机号 | string | string |
| └─ priority | 优先级 | integer(int32) | integer(int32) |
| └─ userstate | 用户状态 | integer(int32) | integer(int32) |
| └─ createdate | 创建时间 | integer(int64) | integer(int64) |
| └─ changedate | 修改时间 | integer(int64) | integer(int64) |
| └─ sgsource | 施工来源 | string | string |
| └─ sgloginflag | 施工登录标识 | string | string |
| └─ proname | 项目名称 | string | string |
| └─ postid | 岗位ID | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "usrid": "", // 用户ID
      "usrname": "", // 用户名
      "account": "", // 账号
      "deptid": "", // 部门ID
      "deptname": "", // 部门名称
      "proorgid": "", // 项目组织ID
      "proorgname": "", // 项目组织名称
      "usertype": 0, // 用户类型
      "grade": "", // 等级
      "personnelidcardno": "", // 身份证号码
      "mobilePhone": "", // 手机号
      "priority": 0, // 优先级
      "userstate": 0, // 用户状态
      "createdate": 0, // 创建时间
      "changedate": 0, // 修改时间
      "sgsource": "", // 施工来源
      "sgloginflag": "", // 施工登录标识
      "proname": "", // 项目名称
      "postid": "" // 岗位ID
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-基础平台接口数据>)
