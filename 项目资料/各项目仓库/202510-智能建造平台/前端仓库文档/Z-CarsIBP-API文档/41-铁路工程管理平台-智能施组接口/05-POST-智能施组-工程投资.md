# 智能施组-工程投资

**接口地址**：`/znjz/ibp-service/api/outPortData/getProjectInvestment`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：智能施组-工程投资

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段Id | body | false | string | string |
| projectId | 项目Id | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultProjectInvestmentVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 工程投资 | ProjectInvestmentVO | ProjectInvestmentVO |
| └─ cumulativeCompleted | 累计完成（京津冀项目用） | object | object |
| └─ bjjManage | 京津冀管理字段（京津冀项目用） | object | object |
| └─ jjjCompany | 京津冀公司（京津冀公司用） | object | object |
| └─ cumulativePlanned | 累计计划（京津冀公司用） | object | object |
| └─ bjjSjzManage | 京津冀实际管理字段（京津冀公司用） | object | object |
| └─ invest | 初设批复投资 | string | string |
| └─ sgtSyTotalnum | 剩余投资金额 | string | string |
| └─ sgtSyTotalnumUnit | 剩余投资金额单位；枚举：元、万、亿 | string | string |
| └─ totalDesignAmount | 施工合同总额（施工图总金额 + 手动追加的计划金额） | string | string |
| └─ totalDesignAmountUnit | 施工合同总额单位；枚举：元、万、亿 | string | string |
| └─ sghteWce | 施工合同额完成额 | string | string |
| └─ sghteWceUnit | 施工合同额完成额单位；枚举：元、万、亿 | string | string |
| └─ sghteSye | 施工合同额剩余额 | string | string |
| └─ sghteSyeUnit | 施工合同额剩余额单位；枚举：元、万、亿 | string | string |
| └─ sghteRatio | 施工合同额完成率（原始值） | string | string |
| └─ sghteRatioShow | 施工合同额完成率（前端显示用，已转换为百分比） | string | string |
| └─ sgtJhAmount | 施工图计划金额 | string | string |
| └─ sgtJhAmountUnit | 施工图计划金额单位；枚举：元、万、亿 | string | string |
| └─ sgtSjAmount | 施工图完成金额 | string | string |
| └─ sgtSjAmountUnit | 施工图完成金额单位；枚举：元、万、亿 | string | string |
| └─ sgtCompletionRatio | 施工图总完成率（%） | number(double) | number(double) |
| └─ bgZhengAmount | 正变更金额 | string | string |
| └─ bgZhengAmountUnit | 正变更金额单位；枚举：元、万、亿 | string | string |
| └─ bgFuAmount | 负变更金额 | string | string |
| └─ bgFuAmountUnit | 负变更金额单位；枚举：元、万、亿 | string | string |
| └─ bgTotalAmount | 变更总金额 | string | string |
| └─ bgTotalAmountUnit | 变更总金额单位；枚举：元、万、亿 | string | string |
| └─ yearPlanAmount | 本年计划金额 | string | string |
| └─ yearPlanAmountUnit | 本年计划金额单位；枚举：元、万、亿 | string | string |
| └─ yearActualAmount | 本年实际完成金额 | string | string |
| └─ yearActualAmountUnit | 本年实际完成金额单位；枚举：元、万、亿 | string | string |
| └─ yearCompletionRatio | 本年完成率（%） | number(double) | number(double) |
| └─ quarterPlanAmount | 本季计划金额 | string | string |
| └─ quarterPlanAmountUnit | 本季计划金额单位；枚举：元、万、亿 | string | string |
| └─ quarterActualAmount | 本季实际完成金额 | string | string |
| └─ quarterActualAmountUnit | 本季实际完成金额单位；枚举：元、万、亿 | string | string |
| └─ quarterCompletionRatio | 本季度完成率（%） | number(double) | number(double) |
| └─ monthPlanAmount | 本月计划金额 | string | string |
| └─ monthPlanAmountUnit | 本月计划金额单位；枚举：元、万、亿 | string | string |
| └─ monthActualAmount | 本月实际完成金额 | string | string |
| └─ monthActualAmountUnit | 本月实际完成金额单位；枚举：元、万、亿 | string | string |
| └─ monthCompletionRatio | 本月完成率（%） | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 工程投资
    "cumulativeCompleted": null, // 累计完成（京津冀项目用）
    "bjjManage": null, // 京津冀管理字段（京津冀项目用）
    "jjjCompany": null, // 京津冀公司（京津冀公司用）
    "cumulativePlanned": null, // 累计计划（京津冀公司用）
    "bjjSjzManage": null, // 京津冀实际管理字段（京津冀公司用）
    "invest": 536.3386, // 初设批复投资
    "sgtSyTotalnum": 217.68, // 剩余投资金额
    "sgtSyTotalnumUnit": "亿", // 剩余投资金额单位；枚举：元、万、亿
    "totalDesignAmount": 252.24, // 施工合同总额（施工图总金额 + 手动追加的计划金额）
    "totalDesignAmountUnit": "亿", // 施工合同总额单位；枚举：元、万、亿
    "sghteWce": 3.83, // 施工合同额完成额
    "sghteWceUnit": "亿", // 施工合同额完成额单位；枚举：元、万、亿
    "sghteSye": 248.4, // 施工合同额剩余额
    "sghteSyeUnit": "亿", // 施工合同额剩余额单位；枚举：元、万、亿
    "sghteRatio": 0.0152, // 施工合同额完成率（原始值）
    "sghteRatioShow": 1.52, // 施工合同额完成率（前端显示用，已转换为百分比）
    "sgtJhAmount": 221.51, // 施工图计划金额
    "sgtJhAmountUnit": "亿", // 施工图计划金额单位；枚举：元、万、亿
    "sgtSjAmount": 3.83, // 施工图完成金额
    "sgtSjAmountUnit": "亿", // 施工图完成金额单位；枚举：元、万、亿
    "sgtCompletionRatio": 1.73, // 施工图总完成率（%）
    "bgZhengAmount": 0, // 正变更金额
    "bgZhengAmountUnit": "元", // 正变更金额单位；枚举：元、万、亿
    "bgFuAmount": 0, // 负变更金额
    "bgFuAmountUnit": "元", // 负变更金额单位；枚举：元、万、亿
    "bgTotalAmount": 0, // 变更总金额
    "bgTotalAmountUnit": "元", // 变更总金额单位；枚举：元、万、亿
    "yearPlanAmount": 42.21, // 本年计划金额
    "yearPlanAmountUnit": "亿", // 本年计划金额单位；枚举：元、万、亿
    "yearActualAmount": 2.73, // 本年实际完成金额
    "yearActualAmountUnit": "亿", // 本年实际完成金额单位；枚举：元、万、亿
    "yearCompletionRatio": 6.48, // 本年完成率（%）
    "quarterPlanAmount": 3.33, // 本季计划金额
    "quarterPlanAmountUnit": "亿", // 本季计划金额单位；枚举：元、万、亿
    "quarterActualAmount": 2.73, // 本季实际完成金额
    "quarterActualAmountUnit": "亿", // 本季实际完成金额单位；枚举：元、万、亿
    "quarterCompletionRatio": 82.1, // 本季度完成率（%）
    "monthPlanAmount": 1.11, // 本月计划金额
    "monthPlanAmountUnit": "亿", // 本月计划金额单位；枚举：元、万、亿
    "monthActualAmount": 700, // 本月实际完成金额
    "monthActualAmountUnit": "元", // 本月实际完成金额单位；枚举：元、万、亿
    "monthCompletionRatio": 0.0 // 本月完成率（%）
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-智能施组接口>)
