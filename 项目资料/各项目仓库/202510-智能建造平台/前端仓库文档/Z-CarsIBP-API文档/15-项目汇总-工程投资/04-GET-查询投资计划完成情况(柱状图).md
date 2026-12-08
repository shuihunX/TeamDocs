# 查询投资计划完成情况(柱状图)

**接口地址**：`/znjz/ibp-service/api/project-inv-summary/plan`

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
| 200 | OK | ResultListInvestmentPlanVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | InvestmentPlanVO |
| └─ name | 统计维度名称（年份/标段名称/专业名称） | string | string |
| └─ plannedInvestment | 计划投资（亿） | number | number |
| └─ plannedCompletion | 计划完成（亿） | number | number |
| └─ year | 年度值 | integer(int32) | integer(int32) |
| └─ quarter | 季度值（1-4） | integer(int32) | integer(int32) |
| └─ month | 月份值（1-12） | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "name": "", // 统计维度名称（年份/标段名称/专业名称）
      "plannedInvestment": 0, // 计划投资（亿）
      "plannedCompletion": 0, // 计划完成（亿）
      "year": 0, // 年度值
      "quarter": 0, // 季度值（1-4）
      "month": 0 // 月份值（1-12）
    }
  ]
}
```

[返回目录](<../目录.md#tag-项目汇总-工程投资>)
