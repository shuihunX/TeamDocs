# 生产任务构件明细

**接口地址**：`/znjz/ibp-service/api/ssf/special/productionTaskComponentDetailList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：查询生产任务下构件任务的计划、实际生产、半成品和原材料数据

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
| 200 | OK | ResultSsfProductionTaskComponentDetailListVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 生产任务构件任务明细列表 | SsfProductionTaskComponentDetailListVO | SsfProductionTaskComponentDetailListVO |
| └─ total | 表格合计行 | SsfProductionTaskComponentDetailVO | SsfProductionTaskComponentDetailVO |
| │ └─ totalRow | 是否为合计行 | boolean | boolean |
| │ └─ componentTaskNo | 构件任务单号 | string | string |
| │ └─ subProjectName | 分部分项，取构件任务备注 | string | string |
| │ └─ componentType | 构件类型，取构件基本信息 | string | string |
| │ └─ componentName | 构件名称 | string | string |
| │ └─ componentCode | 构件编码 | string | string |
| │ └─ appearanceSize | 外观尺寸 | string | string |
| │ └─ plannedComponentCount | 计划构件生产数，件 | integer(int32) | integer(int32) |
| │ └─ actualComponentCount | 实际构件生产数，件 | integer(int32) | integer(int32) |
| │ └─ plannedComponentWeight | 计划构件生产量，千克 | number(double) | number(double) |
| │ └─ actualComponentWeight | 实际构件生产量，千克 | number(double) | number(double) |
| │ └─ componentTaskStatus | 构件任务状态：0未开始，1已完成，2生产中 | integer(int32) | integer(int32) |
| │ └─ componentTaskStatusName | 构件任务状态名称 | string | string |
| │ └─ processingStartDate | 首次实际加工日期 | string(date) | string(date) |
| │ └─ processingEndDate | 最近实际加工日期 | string(date) | string(date) |
| │ └─ plannedSemiProductCount | 计划半成品生产数，件 | integer(int32) | integer(int32) |
| │ └─ actualSemiProductCount | 实际半成品生产数，件 | integer(int32) | integer(int32) |
| │ └─ plannedSemiProductWeight | 计划半成品生产量，千克 | number(double) | number(double) |
| │ └─ actualSemiProductWeight | 实际半成品生产量，千克 | number(double) | number(double) |
| │ └─ consumedSemiProductCount | 半成品实际消耗数，件 | integer(int32) | integer(int32) |
| │ └─ remainingSemiProductCount | 半成品当前剩余数，实际生产数减实际消耗数，件 | integer(int32) | integer(int32) |
| │ └─ consumedSemiProductWeight | 半成品实际消耗量，千克 | number(double) | number(double) |
| │ └─ remainingSemiProductWeight | 半成品当前剩余量，实际生产量减实际消耗量，千克 | number(double) | number(double) |
| │ └─ rawMaterialConsumptionQuantity | 原材料实际消耗量，按日原材料消耗表累计 | number(double) | number(double) |
| │ └─ shipmentWeight | 产品实际发运量，吨 | number(double) | number(double) |
| └─ detailList | 构件任务明细列表 | array | SsfProductionTaskComponentDetailVO |
| │ └─ totalRow | 是否为合计行 | boolean | boolean |
| │ └─ componentTaskNo | 构件任务单号 | string | string |
| │ └─ subProjectName | 分部分项，取构件任务备注 | string | string |
| │ └─ componentType | 构件类型，取构件基本信息 | string | string |
| │ └─ componentName | 构件名称 | string | string |
| │ └─ componentCode | 构件编码 | string | string |
| │ └─ appearanceSize | 外观尺寸 | string | string |
| │ └─ plannedComponentCount | 计划构件生产数，件 | integer(int32) | integer(int32) |
| │ └─ actualComponentCount | 实际构件生产数，件 | integer(int32) | integer(int32) |
| │ └─ plannedComponentWeight | 计划构件生产量，千克 | number(double) | number(double) |
| │ └─ actualComponentWeight | 实际构件生产量，千克 | number(double) | number(double) |
| │ └─ componentTaskStatus | 构件任务状态：0未开始，1已完成，2生产中 | integer(int32) | integer(int32) |
| │ └─ componentTaskStatusName | 构件任务状态名称 | string | string |
| │ └─ processingStartDate | 首次实际加工日期 | string(date) | string(date) |
| │ └─ processingEndDate | 最近实际加工日期 | string(date) | string(date) |
| │ └─ plannedSemiProductCount | 计划半成品生产数，件 | integer(int32) | integer(int32) |
| │ └─ actualSemiProductCount | 实际半成品生产数，件 | integer(int32) | integer(int32) |
| │ └─ plannedSemiProductWeight | 计划半成品生产量，千克 | number(double) | number(double) |
| │ └─ actualSemiProductWeight | 实际半成品生产量，千克 | number(double) | number(double) |
| │ └─ consumedSemiProductCount | 半成品实际消耗数，件 | integer(int32) | integer(int32) |
| │ └─ remainingSemiProductCount | 半成品当前剩余数，实际生产数减实际消耗数，件 | integer(int32) | integer(int32) |
| │ └─ consumedSemiProductWeight | 半成品实际消耗量，千克 | number(double) | number(double) |
| │ └─ remainingSemiProductWeight | 半成品当前剩余量，实际生产量减实际消耗量，千克 | number(double) | number(double) |
| │ └─ rawMaterialConsumptionQuantity | 原材料实际消耗量，按日原材料消耗表累计 | number(double) | number(double) |
| │ └─ shipmentWeight | 产品实际发运量，吨 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 生产任务构件任务明细列表
    "total": { // 表格合计行
      "totalRow": false, // 是否为合计行
      "componentTaskNo": "", // 构件任务单号
      "subProjectName": "", // 分部分项，取构件任务备注
      "componentType": "", // 构件类型，取构件基本信息
      "componentName": "", // 构件名称
      "componentCode": "", // 构件编码
      "appearanceSize": "", // 外观尺寸
      "plannedComponentCount": 0, // 计划构件生产数，件
      "actualComponentCount": 0, // 实际构件生产数，件
      "plannedComponentWeight": 0, // 计划构件生产量，千克
      "actualComponentWeight": 0, // 实际构件生产量，千克
      "componentTaskStatus": 0, // 构件任务状态：0未开始，1已完成，2生产中
      "componentTaskStatusName": "", // 构件任务状态名称
      "processingStartDate": "", // 首次实际加工日期
      "processingEndDate": "", // 最近实际加工日期
      "plannedSemiProductCount": 0, // 计划半成品生产数，件
      "actualSemiProductCount": 0, // 实际半成品生产数，件
      "plannedSemiProductWeight": 0, // 计划半成品生产量，千克
      "actualSemiProductWeight": 0, // 实际半成品生产量，千克
      "consumedSemiProductCount": 0, // 半成品实际消耗数，件
      "remainingSemiProductCount": 0, // 半成品当前剩余数，实际生产数减实际消耗数，件
      "consumedSemiProductWeight": 0, // 半成品实际消耗量，千克
      "remainingSemiProductWeight": 0, // 半成品当前剩余量，实际生产量减实际消耗量，千克
      "rawMaterialConsumptionQuantity": 0, // 原材料实际消耗量，按日原材料消耗表累计
      "shipmentWeight": 0 // 产品实际发运量，吨
    },
    "detailList": [ // 构件任务明细列表
      {
        "totalRow": false, // 是否为合计行
        "componentTaskNo": "", // 构件任务单号
        "subProjectName": "", // 分部分项，取构件任务备注
        "componentType": "", // 构件类型，取构件基本信息
        "componentName": "", // 构件名称
        "componentCode": "", // 构件编码
        "appearanceSize": "", // 外观尺寸
        "plannedComponentCount": 0, // 计划构件生产数，件
        "actualComponentCount": 0, // 实际构件生产数，件
        "plannedComponentWeight": 0, // 计划构件生产量，千克
        "actualComponentWeight": 0, // 实际构件生产量，千克
        "componentTaskStatus": 0, // 构件任务状态：0未开始，1已完成，2生产中
        "componentTaskStatusName": "", // 构件任务状态名称
        "processingStartDate": "", // 首次实际加工日期
        "processingEndDate": "", // 最近实际加工日期
        "plannedSemiProductCount": 0, // 计划半成品生产数，件
        "actualSemiProductCount": 0, // 实际半成品生产数，件
        "plannedSemiProductWeight": 0, // 计划半成品生产量，千克
        "actualSemiProductWeight": 0, // 实际半成品生产量，千克
        "consumedSemiProductCount": 0, // 半成品实际消耗数，件
        "remainingSemiProductCount": 0, // 半成品当前剩余数，实际生产数减实际消耗数，件
        "consumedSemiProductWeight": 0, // 半成品实际消耗量，千克
        "remainingSemiProductWeight": 0, // 半成品当前剩余量，实际生产量减实际消耗量，千克
        "rawMaterialConsumptionQuantity": 0, // 原材料实际消耗量，按日原材料消耗表累计
        "shipmentWeight": 0 // 产品实际发运量，吨
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
