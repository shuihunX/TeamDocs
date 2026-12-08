# 隧道投资根据标段分组查询

**接口地址**：`/znjz/ibp-service/api/inv/invMajorGroupBySection`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：隧道投资根据标段分组查询

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段Id | body | false | string | string |
| projectId | 项目Id | body | true | string | string |
| majorName | 专业名称 | body | false | string | string |
| startDate | 开始时间,yyyy-MM-dd格式 | body | false | string | string |
| stopDate | 结束时间,yyyy-MM-dd格式 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListInvMajorGroupBySectionVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | InvMajorGroupBySectionVO |
| └─ projectId | 项目 ID | integer(int64) | integer(int64) |
| └─ sectionId | 标段 ID | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ majorName | 专业名称 | string | string |
| └─ jhwcTotalnum | 投资金额（原始值，单位：元） | number(double) | number(double) |
| └─ sjwcTotalnum | 实际完成金额（原始值，单位：元） | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "projectId": 0, // 项目 ID
      "sectionId": 0, // 标段 ID
      "sectionName": "", // 标段名称
      "majorName": "", // 专业名称
      "jhwcTotalnum": 4418137863.11, // 投资金额（原始值，单位：元）
      "sjwcTotalnum": 267523488.13999647 // 实际完成金额（原始值，单位：元）
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-投资管理>)
