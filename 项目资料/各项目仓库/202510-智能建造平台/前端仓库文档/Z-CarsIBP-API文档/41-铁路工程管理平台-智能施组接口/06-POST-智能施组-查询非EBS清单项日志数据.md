# 智能施组-查询非EBS清单项日志数据

**接口地址**：`/znjz/ibp-service/api/outPortData/getNotEbsReportList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：智能施组-查询非EBS清单项日志数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段Id | body | false | string | string |
| projectId | 项目Id | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListNotEbsReportListVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | NotEbsReportListVO |
| └─ id | 主键 ID | string | string |
| └─ projectId | 项目 ID | string | string |
| └─ sectionId | 标段 ID | string | string |
| └─ notEbsid | 非 EBS 清单项 ID | string | string |
| └─ name | 名称 | string | string |
| └─ reportDate | 填报日期 | string(date) | string(date) |
| └─ status | 施工状态 | string | string |
| └─ todayfinished | 本日完成量 | string | string |
| └─ todayfinishednum | 本日完成额 | string | string |
| └─ accumulatedamount | 累计完成量（截止到当日的累计完成量） | string | string |
| └─ description | 施工说明 | string | string |
| └─ isDelete | 删除标志（0：未删除；1：已删除） | string | string |
| └─ createBy | 创建人 | string | string |
| └─ createDate | 创建时间 | integer(int64) | integer(int64) |
| └─ updateBy | 更新人 | string | string |
| └─ updateDate | 更新时间 | integer(int64) | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 主键 ID
      "projectId": "", // 项目 ID
      "sectionId": "", // 标段 ID
      "notEbsid": "", // 非 EBS 清单项 ID
      "name": "", // 名称
      "reportDate": "", // 填报日期
      "status": "", // 施工状态
      "todayfinished": "", // 本日完成量
      "todayfinishednum": "", // 本日完成额
      "accumulatedamount": "", // 累计完成量（截止到当日的累计完成量）
      "description": "", // 施工说明
      "isDelete": "", // 删除标志（0：未删除；1：已删除）
      "createBy": "", // 创建人
      "createDate": 0, // 创建时间
      "updateBy": "", // 更新人
      "updateDate": 0 // 更新时间
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-智能施组接口>)
