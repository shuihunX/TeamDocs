# 隧道投资总览

**接口地址**：`/znjz/ibp-service/api/inv/invMajorStatsOverView`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：隧道投资总览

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
| 200 | OK | ResultInvMajorStatsOverviewVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | InvMajorStatsOverviewVO | InvMajorStatsOverviewVO |
| └─ weekActualNum | 周维度实际完成金额 | number | number |
| └─ weekActualUnit | 周维度实际完成金额单位 | string | string |
| └─ monthActualNum | 月度维度实际完成金额 | number | number |
| └─ monthActualUnit | 月度维度实际完成金额单位 | string | string |
| └─ yearActualNum | 年度维度实际完成金额 | number | number |
| └─ yearActualUnit | 年度维度实际完成金额单位 | string | string |
| └─ yesterdayActualNum | 昨日维度实际完成金额 | number | number |
| └─ yesterdayActualUnit | 昨日维度实际完成金额单位 | string | string |
| └─ totalPlanNum | 开累维度计划完成金额 | number | number |
| └─ totalPlanUnit | 开累维度计划完成金额单位 | string | string |
| └─ totalActualNum | 开累维度实际完成金额 | number | number |
| └─ totalActualUnit | 开累维度实际完成金额单位 | string | string |
| └─ totalActualRate | 开累维度完成占比 | number | number |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "weekActualNum": 0, // 周维度实际完成金额
    "weekActualUnit": "", // 周维度实际完成金额单位
    "monthActualNum": 0, // 月度维度实际完成金额
    "monthActualUnit": "", // 月度维度实际完成金额单位
    "yearActualNum": 0, // 年度维度实际完成金额
    "yearActualUnit": "", // 年度维度实际完成金额单位
    "yesterdayActualNum": 0, // 昨日维度实际完成金额
    "yesterdayActualUnit": "", // 昨日维度实际完成金额单位
    "totalPlanNum": 0, // 开累维度计划完成金额
    "totalPlanUnit": "", // 开累维度计划完成金额单位
    "totalActualNum": 0, // 开累维度实际完成金额
    "totalActualUnit": "", // 开累维度实际完成金额单位
    "totalActualRate": 0 // 开累维度完成占比
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-投资管理>)
