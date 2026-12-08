# 根据标段查询隧道投资兑现率统计

**接口地址**：`/znjz/ibp-service/api/inv/buildInvestmentStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据标段查询隧道投资兑现率统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID；已不是页面展示字段，传入时按标段过滤，不传时查询全部 | body | false | integer(int64) | integer(int64) |
| startDate | 开始时间，格式：yyyy-MM-dd；只影响日期区间完成统计 | body | false | string | string |
| stopDate | 结束时间，格式：yyyy-MM-dd；只影响日期区间完成统计 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListInvBuildInvestmentStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | InvBuildInvestmentStatisticsVO |
| └─ serialNumber | 序号 | integer(int32) | integer(int32) |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ sectionId | 标段ID，仅用于数据归属，不作为表格展示字段 | integer(int64) | integer(int64) |
| └─ buildId | 构筑物ID | integer(int64) | integer(int64) |
| └─ buildType | 构筑物类型 | string | string |
| └─ name | 隧道名称 | string | string |
| └─ statisticsDate | 统计日期 | string(date) | string(date) |
| └─ rangeStartDate | 日期区间开始日期；未传日期时为本周周一 | string(date) | string(date) |
| └─ rangeStopDate | 日期区间结束日期；未传日期时为本周周日 | string(date) | string(date) |
| └─ yesterdayDate | 昨日日期 | string(date) | string(date) |
| └─ yesterdayActualNum | 昨日完成金额，元 | number | number |
| └─ rangeActualNum | 日期区间完成金额，元 | number | number |
| └─ weekActualNum | 本周完成金额 | number | number |
| └─ monthActualNum | 本月完成金额，元 | number | number |
| └─ yearActualNum | 本年完成金额，元 | number | number |
| └─ totalActualNum | 开累完成金额，元 | number | number |
| └─ contractAmount | 合同额，元 | number | number |
| └─ completionRatio | 完成占比，小数值 | number | number |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "serialNumber": 0, // 序号
      "projectId": 0, // 项目ID
      "sectionId": 0, // 标段ID，仅用于数据归属，不作为表格展示字段
      "buildId": 0, // 构筑物ID
      "buildType": "", // 构筑物类型
      "name": "", // 隧道名称
      "statisticsDate": "", // 统计日期
      "rangeStartDate": "", // 日期区间开始日期；未传日期时为本周周一
      "rangeStopDate": "", // 日期区间结束日期；未传日期时为本周周日
      "yesterdayDate": "", // 昨日日期
      "yesterdayActualNum": 0, // 昨日完成金额，元
      "rangeActualNum": 0, // 日期区间完成金额，元
      "weekActualNum": 0, // 本周完成金额
      "monthActualNum": 0, // 本月完成金额，元
      "yearActualNum": 0, // 本年完成金额，元
      "totalActualNum": 0, // 开累完成金额，元
      "contractAmount": 0, // 合同额，元
      "completionRatio": 0 // 完成占比，小数值
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-投资管理>)
