# 智能施组-获取实物工程量统计

**接口地址**：`/znjz/ibp-service/api/outPortData/getRealProgress`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：智能施组-实物工程量统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段Id | body | false | string | string |
| projectId | 项目Id | body | true | string | string |
| buildType | 专业类型：路基 568，桥梁 571，隧道 578，铺轨 576，四电 579，站场 580，站房 10571 | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListRealProgressVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | RealProgressVO |
| └─ name | 清单/工序名称 | string | string |
| └─ unit | 单位 | string | string |
| └─ sjQuantity | 设计数量 | number | number |
| └─ sjSjwcQuantity | 施工实际完成数量 | number | number |
| └─ klJhwcNum | 开累计划完成数量 | number | number |
| └─ klSjwcNum | 开累实际完成数量 | number | number |
| └─ klRatio | 开累完成率 | number | number |
| └─ yearJhwcNum | 年度计划完成数量 | number | number |
| └─ yearSjwcNum | 年度实际完成数量 | number | number |
| └─ yearRatio | 年度完成率 | number | number |
| └─ jdJhwcNum | 季度计划完成数量 | number | number |
| └─ jdSjwcNum | 季度实际完成数量 | number | number |
| └─ jdRatio | 季度完成率 | number | number |
| └─ monthJhwcNum | 月度计划完成数量 | number | number |
| └─ monthSjwcNum | 月度实际完成数量 | number | number |
| └─ monthRatio | 月度完成率 | number | number |
| └─ completionRatio | 完工完成率 | number | number |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "name": "", // 清单/工序名称
      "unit": "", // 单位
      "sjQuantity": 0, // 设计数量
      "sjSjwcQuantity": 0, // 施工实际完成数量
      "klJhwcNum": 0, // 开累计划完成数量
      "klSjwcNum": 0, // 开累实际完成数量
      "klRatio": 0, // 开累完成率
      "yearJhwcNum": 0, // 年度计划完成数量
      "yearSjwcNum": 0, // 年度实际完成数量
      "yearRatio": 0, // 年度完成率
      "jdJhwcNum": 0, // 季度计划完成数量
      "jdSjwcNum": 0, // 季度实际完成数量
      "jdRatio": 0, // 季度完成率
      "monthJhwcNum": 0, // 月度计划完成数量
      "monthSjwcNum": 0, // 月度实际完成数量
      "monthRatio": 0, // 月度完成率
      "completionRatio": 0 // 完工完成率
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-智能施组接口>)
