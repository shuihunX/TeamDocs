# 单点登录加密

**接口地址**：`/znjz/ibp-service/api/auth/sso-cars-encryption`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据应用密钥生成单点登录加密串

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| userId | 用户ID | body | false | integer(int64) | integer(int64) |
| userName | 用户名称 | body | false | string | string |
| deptName | 部门名称 | body | false | string | string |
| orgName | 组织机构名称 | body | false | string | string |
| isCars | 是否铁路工程管理平台账号 | body | false | integer(int32) | integer(int32) |
| accountType | 账号类型,1、项目级，2、标段级 | body | false | integer(int32) | integer(int32) |
| appId | 应用ID | body | false | integer(int64) | integer(int64) |
| realName | 姓名 | body | false | string | string |
| currentProjectId | 所属当前项目ID | body | false | string | string |
| currentSectionId | 所属当前标段ID | body | false | string | string |
| currentSiteId | 所属当前工点ID | body | false | string | string |
| startTime | 回放开始时间 | body | false | string | string |
| timestamp | 时间戳 | body | false | integer(int64) | integer(int64) |
| videoPlay |  | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultString |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": ""
}
```

[返回目录](<../目录.md#tag-用户鉴权>)
