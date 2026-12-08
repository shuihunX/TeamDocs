# 查询投资计划完成情况(表格-标段和总体类别)

**接口地址**：`/znjz/ibp-service/api/project-inv-summary/table-section`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：支持按总体、标段、专业维度查询，支持年度、季度、月度时间维度

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| queryDTO | 投资计划完成情况查询参数 | query | true | InvestmentPlanQueryDTO | InvestmentPlanQueryDTO |
| └─ projectId | 项目 ID |  | true | integer(int64) | integer(int64) |
| └─ dimension | 统计维度：1-总体 2-标段 3-专业 |  | false | integer(int32) | integer(int32) |
| └─ timeDimension | 时间维度：1-开累 2-年 3-季度 4-月度 |  | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListProjectInvStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ProjectInvStatisticsVO |
| └─ sectionName | 名称 | string | string |
| └─ majorName | 专业名称 | string | string |
| └─ totalInvestment | 总投资额 | number | number |
| └─ completedAmount | 累计完成 | number | number |
| └─ annualInvestment | 年度投资 | number | number |
| └─ annualPlan | 年度计划 | number | number |
| └─ quarterlyInvestment | 季度投资 | number | number |
| └─ quarterlyPlan | 季度计划 | number | number |
| └─ monthlyInvestment | 月度投资 | number | number |
| └─ monthlyPlan | 月度计划 | number | number |
| └─ changeAmount | 变更总金额 | number | number |
| └─ changeAmountUnit | 变更总金额单位 | string | string |
| └─ positiveChangeAmount | 正变更金额 | number | number |
| └─ negativeChangeAmount | 负变更金额 | number | number |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "sectionName": "", // 名称
      "majorName": "", // 专业名称
      "totalInvestment": 0, // 总投资额
      "completedAmount": 0, // 累计完成
      "annualInvestment": 0, // 年度投资
      "annualPlan": 0, // 年度计划
      "quarterlyInvestment": 0, // 季度投资
      "quarterlyPlan": 0, // 季度计划
      "monthlyInvestment": 0, // 月度投资
      "monthlyPlan": 0, // 月度计划
      "changeAmount": 0, // 变更总金额
      "changeAmountUnit": "", // 变更总金额单位
      "positiveChangeAmount": 0, // 正变更金额
      "negativeChangeAmount": 0 // 负变更金额
    }
  ]
}
```

[返回目录](<../目录.md#tag-项目汇总-工程投资>)
