# 人员管理-标段劳务公司信息数据下载

**接口地址**：`/znjz/ibp-service/api/PerMage/getCompanyList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：人员管理-标段劳务公司信息数据下载

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| bdId | 标段Id | body | false | string | string |
| projectId | 项目Id | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListLaborCompanyVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | LaborCompanyVO |
| └─ id | 劳务公司ID | integer(int64) | integer(int64) |
| └─ companyName | 劳务公司名称 | string | string |
| └─ companyCode | 公司信用代码 | string | string |
| └─ corpType | 企业注册登记类型 | integer(int32) | integer(int32) |
| └─ address | 登记地址 | string | string |
| └─ legalMan | 法定代表人姓名 | string | string |
| └─ idType | 证件类型 | integer(int32) | integer(int32) |
| └─ regCapital | 注册资本 | number(double) | number(double) |
| └─ establishDate | 成立日期 | string | string |
| └─ projectId | 项目ID | string | string |
| └─ segmentId | 标段ID | string | string |
| └─ gqId | 工区ID | string | string |
| └─ status | 是否在场（0:否，1:是） | integer(int32) | integer(int32) |
| └─ sdate | 进场时间 | string | string |
| └─ edate | 退场时间 | string | string |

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
      "companyCode": "", // 公司信用代码
      "corpType": 0, // 企业注册登记类型
      "address": "", // 登记地址
      "legalMan": "", // 法定代表人姓名
      "idType": 0, // 证件类型
      "regCapital": 0, // 注册资本
      "establishDate": "", // 成立日期
      "projectId": "", // 项目ID
      "segmentId": "", // 标段ID
      "gqId": "", // 工区ID
      "status": 0, // 是否在场（0:否，1:是）
      "sdate": "", // 进场时间
      "edate": "" // 退场时间
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员管理接口>)
