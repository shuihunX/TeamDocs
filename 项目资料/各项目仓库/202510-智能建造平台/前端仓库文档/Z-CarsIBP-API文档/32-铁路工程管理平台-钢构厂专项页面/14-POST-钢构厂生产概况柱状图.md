# 钢构厂生产概况柱状图

**接口地址**：`/znjz/ibp-service/api/ssf/special/productionChartStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按生产进度、库存总量、发运总量返回图表数据，支持时间筛选

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |
| sectionAreaCode | 钢构厂工区编码，不传时统计项目或标段下全部钢构厂 | body | false | string | string |
| chartType | 统计维度：PRODUCTION_PROGRESS-生产进度，INVENTORY_TOTAL-库存总量，SHIPMENT_TOTAL-发运总量，TEST_BATCH-试验批次 | body | false | string | string |
| startDate | 统计开始日期 | body | false | string(date) | string(date) |
| endDate | 统计结束日期 | body | false | string(date) | string(date) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSsfProductionChartStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 生产概况柱状图统计信息 | SsfProductionChartStatisticsVO | SsfProductionChartStatisticsVO |
| └─ chartType | 统计维度 | string | string |
| └─ avgDailyCapacity | 日均产能（吨），汇总钢构厂日生产能力 | number(double) | number(double) |
| └─ avgMonthlyCapacity | 月均产能（吨），日均产能乘以当前自然月天数 | number(double) | number(double) |
| └─ rawMaterialTypeList | 原材类型列表，仅库存总量维度返回 | array | string |
| └─ seriesList | 图表系列定义 | array | SsfProductionChartSeriesVO |
| │ └─ field | 字段名 | string | string |
| │ └─ name | 图例名称 | string | string |
| │ └─ chartType | 图表类型：BAR-柱状图，LINE-折线图 | string | string |
| │ └─ rawMaterialType | 原材类型。仅 field 为 rawMaterialInventoryByType 时有值 | string | string |
| │ └─ yaxisIndex |  | integer(int32) | integer(int32) |
| └─ chartDataList | 按标段聚合的图表数据 | array | SsfProductionChartVO |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ designProductionWeight | 设计产量（吨） | number(double) | number(double) |
| │ └─ cumulativeProductionWeight | 开累生产量（吨） | number(double) | number(double) |
| │ └─ cumulativeProgressRate | 开累生产进度（百分比） | number(double) | number(double) |
| │ └─ bridgeProductionWeight | 桥梁开累生产量（吨） | number(double) | number(double) |
| │ └─ tunnelProductionWeight | 隧道开累生产量（吨） | number(double) | number(double) |
| │ └─ roadbedProductionWeight | 路基开累生产量（吨） | number(double) | number(double) |
| │ └─ trackProductionWeight | 轨道开累生产量（吨） | number(double) | number(double) |
| │ └─ semiProductWeight | 半成品库存（吨） | number(double) | number(double) |
| │ └─ rawMaterialInventoryByType | 按原材类型统计的库存重量（吨） | object | object |
| │ └─ totalShipmentWeight | 发运总量（吨） | number(double) | number(double) |
| │ └─ signedShipmentWeight | 已签收重量（吨） | number(double) | number(double) |
| │ └─ bridgeShipmentWeight | 桥梁发运量（吨） | number(double) | number(double) |
| │ └─ tunnelShipmentWeight | 隧道发运量（吨） | number(double) | number(double) |
| │ └─ roadbedShipmentWeight | 路基发运量（吨） | number(double) | number(double) |
| │ └─ trackShipmentWeight | 轨道发运量（吨） | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 生产概况柱状图统计信息
    "chartType": "PRODUCTION_PROGRESS", // 统计维度
    "avgDailyCapacity": 0, // 日均产能（吨），汇总钢构厂日生产能力
    "avgMonthlyCapacity": 0, // 月均产能（吨），日均产能乘以当前自然月天数
    "rawMaterialTypeList": [ // 原材类型列表，仅库存总量维度返回
      ""
    ],
    "seriesList": [ // 图表系列定义
      {
        "field": "designProductionWeight", // 字段名
        "name": "设计产量", // 图例名称
        "chartType": "BAR", // 图表类型：BAR-柱状图，LINE-折线图
        "rawMaterialType": "带肋钢筋", // 原材类型。仅 field 为 rawMaterialInventoryByType 时有值
        "yaxisIndex": 0
      }
    ],
    "chartDataList": [ // 按标段聚合的图表数据
      {
        "sectionId": 0, // 标段ID
        "sectionName": "中铁三局CGJXZQ-1标", // 标段名称
        "designProductionWeight": 1802.2, // 设计产量（吨）
        "cumulativeProductionWeight": 1423.5, // 开累生产量（吨）
        "cumulativeProgressRate": 79.0, // 开累生产进度（百分比）
        "bridgeProductionWeight": 0, // 桥梁开累生产量（吨）
        "tunnelProductionWeight": 0, // 隧道开累生产量（吨）
        "roadbedProductionWeight": 0, // 路基开累生产量（吨）
        "trackProductionWeight": 0, // 轨道开累生产量（吨）
        "semiProductWeight": 0, // 半成品库存（吨）
        "rawMaterialInventoryByType": "", // 按原材类型统计的库存重量（吨）
        "totalShipmentWeight": 0, // 发运总量（吨）
        "signedShipmentWeight": 0, // 已签收重量（吨）
        "bridgeShipmentWeight": 0, // 桥梁发运量（吨）
        "tunnelShipmentWeight": 0, // 隧道发运量（吨）
        "roadbedShipmentWeight": 0, // 路基发运量（吨）
        "trackShipmentWeight": 0 // 轨道发运量（吨）
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
