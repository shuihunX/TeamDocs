# 获取质检验收 EBS 信息列表

**接口地址**：`/znjz/ibp-service/api/quality/inspection/getEbsList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据项目ID、标段ID、时间范围等条件查询质检验收 EBS 信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页大小 | body | false | integer(int32) | integer(int32) |
| updateTime | 更新时间 格式:yyyy-MM-dd HH:mm:ss | body | true | string | string |
| acceptStatus | 验收状态 0或者1 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListQualityInspectionEbsListVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | QualityInspectionEbsListVO |
| └─ ebsId | EBS ID | string | string |
| └─ name | 名称 | string | string |
| └─ cumulativeAccept | 累计验收数量 | integer(int32) | integer(int32) |
| └─ acceptStatus | 验收状态 | integer(int32) | integer(int32) |
| └─ parentId | 父级 ID | string | string |
| └─ projectId | 项目 ID | string | string |
| └─ bidSectionId | 标段 ID | string | string |
| └─ siteId | 工点 ID | string | string |
| └─ auditStartTime | 审核开始时间 | string | string |
| └─ auditEndTime | 审核结束时间 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "ebsId": "", // EBS ID
      "name": "", // 名称
      "cumulativeAccept": 0, // 累计验收数量
      "acceptStatus": 0, // 验收状态
      "parentId": "", // 父级 ID
      "projectId": "", // 项目 ID
      "bidSectionId": "", // 标段 ID
      "siteId": "", // 工点 ID
      "auditStartTime": "", // 审核开始时间
      "auditEndTime": "" // 审核结束时间
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-质检验收>)
