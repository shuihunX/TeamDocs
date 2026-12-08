# 生产任务日生产情况

**接口地址**：`/znjz/ibp-service/api/ssf/special/productionTaskDailyProductionList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按加工日期汇总构件完成、半成品生产消耗和原材料消耗

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | true | string | string |
| sectionId | 标段ID | body | false | string | string |
| sectionAreaCode | 钢构厂工区编码 | body | false | string | string |
| taskOrderNo | 生产任务单号 | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListSsfProductionTaskDailyProductionVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | SsfProductionTaskDailyProductionVO |
| └─ processingDate | 加工日期 | string(date) | string(date) |
| └─ componentProductionCount | 构件当日实际完成数，件 | integer(int32) | integer(int32) |
| └─ componentProductionWeight | 构件当日实际完成量，千克 | number(double) | number(double) |
| └─ semiProductProductionCount | 半成品当日实际生产数，件 | integer(int32) | integer(int32) |
| └─ semiProductProductionWeight | 半成品当日实际生产量，千克 | number(double) | number(double) |
| └─ semiProductConsumptionCount | 半成品当日实际消耗数，件 | integer(int32) | integer(int32) |
| └─ semiProductConsumptionWeight | 半成品当日实际消耗量，千克 | number(double) | number(double) |
| └─ rawMaterialConsumptionQuantity | 原材料当日实际消耗量，按日原材料消耗表累计 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "processingDate": "", // 加工日期
      "componentProductionCount": 0, // 构件当日实际完成数，件
      "componentProductionWeight": 0, // 构件当日实际完成量，千克
      "semiProductProductionCount": 0, // 半成品当日实际生产数，件
      "semiProductProductionWeight": 0, // 半成品当日实际生产量，千克
      "semiProductConsumptionCount": 0, // 半成品当日实际消耗数，件
      "semiProductConsumptionWeight": 0, // 半成品当日实际消耗量，千克
      "rawMaterialConsumptionQuantity": 0 // 原材料当日实际消耗量，按日原材料消耗表累计
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
