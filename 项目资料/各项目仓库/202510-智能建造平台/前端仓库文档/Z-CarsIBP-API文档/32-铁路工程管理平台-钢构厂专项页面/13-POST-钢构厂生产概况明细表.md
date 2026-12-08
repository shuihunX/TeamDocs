# 钢构厂生产概况明细表

**接口地址**：`/znjz/ibp-service/api/ssf/special/productionOverviewTableStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：生产、库存、发运统计明细表，试验字段暂不统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |
| sectionAreaCode | 钢构厂工区编码，不传时统计项目或标段下全部钢构厂 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSsfProductionOverviewTableStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 生产概况明细表统计信息 | SsfProductionOverviewTableStatisticsVO | SsfProductionOverviewTableStatisticsVO |
| └─ rawMaterialTypeList | 原材类型列表，用于动态生成原材库存列 | array | string |
| └─ tableDataList | 明细表数据，第一行为合计 | array | SsfProductionOverviewTableVO |
| │ └─ totalRow | 是否为合计行 | boolean | boolean |
| │ └─ sectionId | 标段ID，合计行为空 | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ designProductionWeight | 设计总产量（吨） | number(double) | number(double) |
| │ └─ cumulativeProductionWeight | 开累生产量（吨） | number(double) | number(double) |
| │ └─ cumulativeProgressRate | 开累生产进度（百分比） | number(double) | number(double) |
| │ └─ bridgeProductionWeight | 桥梁开累生产量（吨） | number(double) | number(double) |
| │ └─ tunnelProductionWeight | 隧道开累生产量（吨） | number(double) | number(double) |
| │ └─ roadbedProductionWeight | 路基开累生产量（吨） | number(double) | number(double) |
| │ └─ trackProductionWeight | 轨道开累生产量（吨） | number(double) | number(double) |
| │ └─ semiProductWeight | 半成品库存（吨） | number(double) | number(double) |
| │ └─ rawMaterialInventoryByType | 按原材类型统计的库存重量（吨），键为 RAW_MATERIAL_TYPE | object | object |
| │ └─ totalShipmentWeight | 发运总量（吨） | number(double) | number(double) |
| │ └─ signedShipmentWeight | 已签收重量（吨） | number(double) | number(double) |
| │ └─ bridgeShipmentWeight | 桥梁发运量（吨） | number(double) | number(double) |
| │ └─ tunnelShipmentWeight | 隧道发运量（吨） | number(double) | number(double) |
| │ └─ roadbedShipmentWeight | 路基发运量（吨） | number(double) | number(double) |
| │ └─ trackShipmentWeight | 轨道发运量（吨） | number(double) | number(double) |
| │ └─ totalTestCount | 试验总数，暂未接入数据 | integer(int32) | integer(int32) |
| │ └─ qualifiedTestCount | 试验通过数，暂未接入数据 | integer(int32) | integer(int32) |
| │ └─ qualificationRate | 试验合格率，暂未接入数据 | number(double) | number(double) |
| │ └─ witnessCount | 见证次数，暂未接入数据 | integer(int32) | integer(int32) |
| │ └─ witnessRate | 见证率，暂未接入数据 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 生产概况明细表统计信息
    "rawMaterialTypeList": [ // 原材类型列表，用于动态生成原材库存列
      ""
    ],
    "tableDataList": [ // 明细表数据，第一行为合计
      {
        "totalRow": false, // 是否为合计行
        "sectionId": 0, // 标段ID，合计行为空
        "sectionName": "CGJXZQ-1标", // 标段名称
        "designProductionWeight": 0, // 设计总产量（吨）
        "cumulativeProductionWeight": 0, // 开累生产量（吨）
        "cumulativeProgressRate": 0, // 开累生产进度（百分比）
        "bridgeProductionWeight": 0, // 桥梁开累生产量（吨）
        "tunnelProductionWeight": 0, // 隧道开累生产量（吨）
        "roadbedProductionWeight": 0, // 路基开累生产量（吨）
        "trackProductionWeight": 0, // 轨道开累生产量（吨）
        "semiProductWeight": 0, // 半成品库存（吨）
        "rawMaterialInventoryByType": "", // 按原材类型统计的库存重量（吨），键为 RAW_MATERIAL_TYPE
        "totalShipmentWeight": 0, // 发运总量（吨）
        "signedShipmentWeight": 0, // 已签收重量（吨）
        "bridgeShipmentWeight": 0, // 桥梁发运量（吨）
        "tunnelShipmentWeight": 0, // 隧道发运量（吨）
        "roadbedShipmentWeight": 0, // 路基发运量（吨）
        "trackShipmentWeight": 0, // 轨道发运量（吨）
        "totalTestCount": 0, // 试验总数，暂未接入数据
        "qualifiedTestCount": 0, // 试验通过数，暂未接入数据
        "qualificationRate": 0, // 试验合格率，暂未接入数据
        "witnessCount": 0, // 见证次数，暂未接入数据
        "witnessRate": 0 // 见证率，暂未接入数据
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
