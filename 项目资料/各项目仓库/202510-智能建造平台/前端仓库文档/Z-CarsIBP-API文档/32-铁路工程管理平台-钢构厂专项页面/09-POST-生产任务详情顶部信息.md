# 生产任务详情顶部信息

**接口地址**：`/znjz/ibp-service/api/ssf/special/productionTaskDetailHeader`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据生产任务单号查询任务基础信息及计划、实际汇总数据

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
| 200 | OK | ResultSsfProductionTaskDetailHeaderVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 生产任务详情顶部汇总信息 | SsfProductionTaskDetailHeaderVO | SsfProductionTaskDetailHeaderVO |
| └─ taskOrderNo | 生产任务单号 | string | string |
| └─ taskName | 生产任务名称 | string | string |
| └─ taskIsComplete | 任务状态：0未开始，1已完成，2已开始未完成 | integer(int32) | integer(int32) |
| └─ taskStatusName | 任务状态名称 | string | string |
| └─ sectionName | 标段名称 | string | string |
| └─ engineeringMajor | 工程专业，取构件基本信息 | string | string |
| └─ productType | 产品类型，取构件基本信息 | string | string |
| └─ plannedComponentCount | 计划构件生产数，件 | integer(int32) | integer(int32) |
| └─ actualComponentCount | 实际构件生产数，件 | integer(int32) | integer(int32) |
| └─ plannedComponentWeight | 计划构件生产量，吨 | number(double) | number(double) |
| └─ actualComponentWeight | 实际构件生产量，吨 | number(double) | number(double) |
| └─ processingStartDate | 首次构件实际加工日期 | string(date) | string(date) |
| └─ processingEndDate | 最近构件实际加工日期 | string(date) | string(date) |
| └─ plannedSemiProductCount | 计划半成品生产数，件 | integer(int32) | integer(int32) |
| └─ actualSemiProductCount | 实际半成品生产数，件 | integer(int32) | integer(int32) |
| └─ plannedSemiProductWeight | 计划半成品生产量，吨 | number(double) | number(double) |
| └─ actualSemiProductWeight | 实际半成品生产量，吨 | number(double) | number(double) |
| └─ rawMaterialConsumptionQuantity | 原材料实际消耗量，按日原材料消耗表累计 | number(double) | number(double) |
| └─ shipmentWeight | 产品实际发运量，吨 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 生产任务详情顶部汇总信息
    "taskOrderNo": "", // 生产任务单号
    "taskName": "", // 生产任务名称
    "taskIsComplete": 0, // 任务状态：0未开始，1已完成，2已开始未完成
    "taskStatusName": "", // 任务状态名称
    "sectionName": "", // 标段名称
    "engineeringMajor": "", // 工程专业，取构件基本信息
    "productType": "", // 产品类型，取构件基本信息
    "plannedComponentCount": 0, // 计划构件生产数，件
    "actualComponentCount": 0, // 实际构件生产数，件
    "plannedComponentWeight": 0, // 计划构件生产量，吨
    "actualComponentWeight": 0, // 实际构件生产量，吨
    "processingStartDate": "", // 首次构件实际加工日期
    "processingEndDate": "", // 最近构件实际加工日期
    "plannedSemiProductCount": 0, // 计划半成品生产数，件
    "actualSemiProductCount": 0, // 实际半成品生产数，件
    "plannedSemiProductWeight": 0, // 计划半成品生产量，吨
    "actualSemiProductWeight": 0, // 实际半成品生产量，吨
    "rawMaterialConsumptionQuantity": 0, // 原材料实际消耗量，按日原材料消耗表累计
    "shipmentWeight": 0 // 产品实际发运量，吨
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
