# 人员管理-标段劳务公司信息数据下载(精简)

**接口地址**：`/znjz/ibp-service/api/PerMage/getCompanySimpleList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：人员管理-标段劳务公司信息数据下载(精简)

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段Id | body | false | string | string |
| projectId | 项目Id | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListLaborCompanySimpleVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | LaborCompanySimpleVO |
| └─ id | 劳务公司ID | integer(int64) | integer(int64) |
| └─ companyName | 劳务公司名称 | string | string |
| └─ projectId | 项目ID | string | string |
| └─ sectionId | 标段ID | string | string |
| └─ status | 是否在场（0:否，1:是） | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 劳务公司ID
      "companyName": "", // 劳务公司名称
      "projectId": "", // 项目ID
      "sectionId": "", // 标段ID
      "status": 0 // 是否在场（0:否，1:是）
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员管理接口>)
