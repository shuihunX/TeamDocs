# 查询投资计划完成情况(表格-专业类别)

**接口地址**：`/znjz/ibp-service/api/project-inv-summary/table-major`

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
| 200 | OK | ResultListProInvTableMajorVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ProInvTableMajorVo |
| └─ sectionName | 名称 | string | string |
| └─ majorData | 名称 | array | MajorInvVo |
| │ └─ majorName | 专业名称 | string | string |
| │ └─ totalInvestment | 总投资额（亿） | number | number |
| │ └─ completedAmount | 累计完成（亿） | number | number |
| │ └─ completedRate | 完成率 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "sectionName": "", // 名称
      "majorData": [ // 名称
        {
          "majorName": "", // 专业名称
          "totalInvestment": 0, // 总投资额（亿）
          "completedAmount": 0, // 累计完成（亿）
          "completedRate": 0 // 完成率
        }
      ]
    }
  ]
}
```

[返回目录](<../目录.md#tag-项目汇总-工程投资>)
