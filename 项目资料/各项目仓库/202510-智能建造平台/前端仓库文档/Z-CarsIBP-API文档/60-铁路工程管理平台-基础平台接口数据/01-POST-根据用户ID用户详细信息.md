# 根据用户ID用户详细信息

**接口地址**：`/znjz/ibp-service/api/bp/user/{userId}`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据用户ID用户详细信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| userId |  | path | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListBpUserVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | BpUserVO |
| └─ usrid |  | string | string |
| └─ usrname |  | string | string |
| └─ account |  | string | string |
| └─ deptid |  | string | string |
| └─ deptname |  | string | string |
| └─ proorgid |  | string | string |
| └─ proorgname |  | string | string |
| └─ usertype |  | integer(int32) | integer(int32) |
| └─ grade |  | string | string |
| └─ personnelidcardno |  | string | string |
| └─ mobilePhone |  | string | string |
| └─ priority |  | integer(int32) | integer(int32) |
| └─ sgsource |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "usrid": "",
      "usrname": "",
      "account": "",
      "deptid": "",
      "deptname": "",
      "proorgid": "",
      "proorgname": "",
      "usertype": 0,
      "grade": "",
      "personnelidcardno": "",
      "mobilePhone": "",
      "priority": 0,
      "sgsource": ""
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-基础平台接口数据>)
