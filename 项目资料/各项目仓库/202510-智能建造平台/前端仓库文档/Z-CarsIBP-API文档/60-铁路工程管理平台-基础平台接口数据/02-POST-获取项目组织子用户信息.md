# 获取项目组织子用户信息

**接口地址**：`/znjz/ibp-service/api/bp/user/proOrgChildUser`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据用户姓名、项目组织ID和类型获取子用户信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| appid |  | body | false | string | string |
| appinsid |  | body | false | string | string |
| personnelName | 用户姓名(模糊查询) | body | true | string | string |
| id | 项目组织/项目组织部门ID | body | true | string | string |
| type | 类型 1:项目组织 2:项目组织部门 | body | true | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListProOrgChildUserVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ProOrgChildUserVO |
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
      "sgloginflag": "" // 施工登录标识
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-基础平台接口数据>)
