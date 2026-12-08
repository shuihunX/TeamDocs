# 构件任务半成品生产与消耗

**接口地址**：`/znjz/ibp-service/api/ssf/special/productionTaskSemiProductList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：查询指定构件任务下半成品的计划、实际生产、消耗和剩余数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | true | string | string |
| sectionId | 标段ID | body | false | string | string |
| sectionAreaCode | 钢构厂工区编码 | body | false | string | string |
| taskOrderNo | 生产任务单号 | body | true | string | string |
| componentTaskNo | 构件任务单号 | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListSsfProductionTaskSemiProductVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | SsfProductionTaskSemiProductVO |
| └─ semiProductId | 半成品ID | integer(int64) | integer(int64) |
| └─ semiProductName | 半成品名称 | string | string |
| └─ rawMaterialSpec | 原材料规格，取半成品基本信息 | string | string |
| └─ semiProductDrawing | 半成品简图地址，取半成品基本信息 | string | string |
| └─ theoreticalWeight | 单件理论重量，千克 | number(double) | number(double) |
| └─ plannedCount | 计划生产数，件 | integer(int32) | integer(int32) |
| └─ actualProductionCount | 实际生产数，件 | integer(int32) | integer(int32) |
| └─ plannedWeight | 计划生产量，千克 | number(double) | number(double) |
| └─ actualProductionWeight | 实际生产量，千克 | number(double) | number(double) |
| └─ semiProductStatus | 半成品状态：0未开始，1已完成，2生产中 | integer(int32) | integer(int32) |
| └─ semiProductStatusName | 半成品状态名称 | string | string |
| └─ processingStartDate | 首次实际生产日期 | string(date) | string(date) |
| └─ processingEndDate | 最近实际生产日期 | string(date) | string(date) |
| └─ consumptionCount | 实际消耗数，件 | integer(int32) | integer(int32) |
| └─ remainingCount | 当前剩余数，实际生产数减实际消耗数，件 | integer(int32) | integer(int32) |
| └─ consumptionWeight | 实际消耗量，千克 | number(double) | number(double) |
| └─ remainingWeight | 当前剩余量，实际生产量减实际消耗量，千克 | number(double) | number(double) |
| └─ componentRawMaterialConsumptionQuantity | 构件任务原材料实际消耗量；现有原材料消耗表未记录半成品ID，无法分摊到单个半成品 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "semiProductId": 0, // 半成品ID
      "semiProductName": "", // 半成品名称
      "rawMaterialSpec": "", // 原材料规格，取半成品基本信息
      "semiProductDrawing": "", // 半成品简图地址，取半成品基本信息
      "theoreticalWeight": 0, // 单件理论重量，千克
      "plannedCount": 0, // 计划生产数，件
      "actualProductionCount": 0, // 实际生产数，件
      "plannedWeight": 0, // 计划生产量，千克
      "actualProductionWeight": 0, // 实际生产量，千克
      "semiProductStatus": 0, // 半成品状态：0未开始，1已完成，2生产中
      "semiProductStatusName": "", // 半成品状态名称
      "processingStartDate": "", // 首次实际生产日期
      "processingEndDate": "", // 最近实际生产日期
      "consumptionCount": 0, // 实际消耗数，件
      "remainingCount": 0, // 当前剩余数，实际生产数减实际消耗数，件
      "consumptionWeight": 0, // 实际消耗量，千克
      "remainingWeight": 0, // 当前剩余量，实际生产量减实际消耗量，千克
      "componentRawMaterialConsumptionQuantity": 0 // 构件任务原材料实际消耗量；现有原材料消耗表未记录半成品ID，无法分摊到单个半成品
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
