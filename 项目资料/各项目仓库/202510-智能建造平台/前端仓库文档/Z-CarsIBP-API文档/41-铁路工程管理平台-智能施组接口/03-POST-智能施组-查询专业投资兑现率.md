# 智能施组-查询专业投资兑现率

**接口地址**：`/znjz/ibp-service/api/outPortData/getSubjectInvestmentDetails`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：智能施组-查询专业投资兑现率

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
| 200 | OK | ResultListSubProjectInvestmentVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | SubProjectInvestmentVO |
| └─ name | 分项工程名称；枚举：桥梁、隧道、路基、路面 | string | string |
| └─ jhwcTotalnum | 投资金额（原始值，单位：元） | number(double) | number(double) |
| └─ jhwcAmountShow | 投资金额（前端显示用，已格式化） | string | string |
| └─ jhwcAmountUnit | 投资金额单位；枚举：元、万、亿 | string | string |
| └─ sjwcTotalnum | 实际完成金额（原始值，单位：元） | number(double) | number(double) |
| └─ sjwcAmountShow | 实际完成金额（前端显示用，已格式化） | string | string |
| └─ sjwcAmountUnit | 实际完成金额单位；枚举：元、万、亿 | string | string |
| └─ jhwcRatio | 完成率（%） | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "name": "桥梁", // 分项工程名称；枚举：桥梁、隧道、路基、路面
      "jhwcTotalnum": 4418137863.11, // 投资金额（原始值，单位：元）
      "jhwcAmountShow": 44.18, // 投资金额（前端显示用，已格式化）
      "jhwcAmountUnit": "亿", // 投资金额单位；枚举：元、万、亿
      "sjwcTotalnum": 267523488.13999647, // 实际完成金额（原始值，单位：元）
      "sjwcAmountShow": 2.68, // 实际完成金额（前端显示用，已格式化）
      "sjwcAmountUnit": "亿", // 实际完成金额单位；枚举：元、万、亿
      "jhwcRatio": 6.06 // 完成率（%）
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-智能施组接口>)
