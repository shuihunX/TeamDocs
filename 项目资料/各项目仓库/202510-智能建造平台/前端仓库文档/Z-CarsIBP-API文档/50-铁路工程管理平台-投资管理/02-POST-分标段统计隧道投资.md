# 分标段统计隧道投资

**接口地址**：`/znjz/ibp-service/api/inv/invMajorStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：分标段统计隧道投资

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目 ID | body | false | integer(int64) | integer(int64) |
| sectionId | 标段 ID | body | false | integer(int64) | integer(int64) |
| majorName | 专业名称 | body | false | string | string |
| startDate | 开始时间,yyyy-MM-dd格式 | body | false | string | string |
| stopDate | 结束时间,yyyy-MM-dd格式 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListInvMajorStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | InvMajorStatisticsVO |
| └─ projectId | 项目 ID | integer(int64) | integer(int64) |
| └─ sectionId | 标段 ID | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ majorName | 专业名称 | string | string |
| └─ statisticsDate | 统计日期 | string(date) | string(date) |
| └─ yearPlanNum | 年维度计划完成金额 | number | number |
| └─ yearPlanUnit | 年维度计划完成金额单位 | string | string |
| └─ yearActualNum | 年维度实际完成金额 | number | number |
| └─ yearActualUnit | 年维度实际完成金额单位 | string | string |
| └─ quarterPlanNum | 季维度计划完成金额 | number | number |
| └─ quarterPlanUnit | 季维度计划完成金额单位 | string | string |
| └─ quarterActualNum | 季维度实际完成金额 | number | number |
| └─ quarterActualUnit | 季维度实际完成金额单位 | string | string |
| └─ monthPlanNum | 月维度计划完成金额 | number | number |
| └─ monthPlanUnit | 月维度计划完成金额单位 | string | string |
| └─ monthActualNum | 月维度实际完成金额 | number | number |
| └─ monthActualUnit | 月维度实际完成金额单位 | string | string |
| └─ weekPlanNum | 周维度计划完成金额 | number | number |
| └─ weekPlanUnit | 周维度计划完成金额单位 | string | string |
| └─ weekActualNum | 周维度实际完成金额 | number | number |
| └─ weekActualUnit | 周维度实际完成金额单位 | string | string |
| └─ yesterdayPlanNum | 昨日维度计划完成金额 | number | number |
| └─ yesterdayPlanUnit | 昨日维度计划完成金额单位 | string | string |
| └─ yesterdayActualNum | 昨日维度实际完成金额 | number | number |
| └─ yesterdayActualUnit | 昨日维度实际完成金额单位 | string | string |
| └─ totalPlanNum | 开累维度计划完成金额 | number | number |
| └─ totalPlanUnit | 开累维度计划完成金额单位 | string | string |
| └─ totalActualNum | 开累维度实际完成金额 | number | number |
| └─ totalActualUnit | 开累维度实际完成金额单位 | string | string |
| └─ jhwcTotalnum | 区间投资金额（原始值，单位：元） | number(double) | number(double) |
| └─ sjwcTotalnum | 区间实际完成金额（原始值，单位：元） | number(double) | number(double) |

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
      "statisticsDate": "", // 统计日期
      "yearPlanNum": 0, // 年维度计划完成金额
      "yearPlanUnit": "", // 年维度计划完成金额单位
      "yearActualNum": 0, // 年维度实际完成金额
      "yearActualUnit": "", // 年维度实际完成金额单位
      "quarterPlanNum": 0, // 季维度计划完成金额
      "quarterPlanUnit": "", // 季维度计划完成金额单位
      "quarterActualNum": 0, // 季维度实际完成金额
      "quarterActualUnit": "", // 季维度实际完成金额单位
      "monthPlanNum": 0, // 月维度计划完成金额
      "monthPlanUnit": "", // 月维度计划完成金额单位
      "monthActualNum": 0, // 月维度实际完成金额
      "monthActualUnit": "", // 月维度实际完成金额单位
      "weekPlanNum": 0, // 周维度计划完成金额
      "weekPlanUnit": "", // 周维度计划完成金额单位
      "weekActualNum": 0, // 周维度实际完成金额
      "weekActualUnit": "", // 周维度实际完成金额单位
      "yesterdayPlanNum": 0, // 昨日维度计划完成金额
      "yesterdayPlanUnit": "", // 昨日维度计划完成金额单位
      "yesterdayActualNum": 0, // 昨日维度实际完成金额
      "yesterdayActualUnit": "", // 昨日维度实际完成金额单位
      "totalPlanNum": 0, // 开累维度计划完成金额
      "totalPlanUnit": "", // 开累维度计划完成金额单位
      "totalActualNum": 0, // 开累维度实际完成金额
      "totalActualUnit": "", // 开累维度实际完成金额单位
      "jhwcTotalnum": 4418137863.11, // 区间投资金额（原始值，单位：元）
      "sjwcTotalnum": 267523488.13999647 // 区间实际完成金额（原始值，单位：元）
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-投资管理>)
