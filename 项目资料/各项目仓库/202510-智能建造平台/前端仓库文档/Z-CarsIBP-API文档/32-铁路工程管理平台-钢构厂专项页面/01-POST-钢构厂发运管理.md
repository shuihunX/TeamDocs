# 钢构厂发运管理

**接口地址**：`/znjz/ibp-service/api/ssf/special/shipmentStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：钢构厂发运管理

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |
| sectionAreaCode | 钢构厂工区编码，不传时统计项目或标段下全部钢构厂 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSsfShipmentStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 发运管理统计信息 | SsfShipmentStatisticsVO | SsfShipmentStatisticsVO |
| └─ totalProductWeight | 产品总量(吨) | number(double) | number(double) |
| └─ totalShipmentWeight | 发货总量(吨) | number(double) | number(double) |
| └─ productInventory | 产品库存(吨) | number(double) | number(double) |
| └─ completionProgress | 完成进度(百分比) | number(double) | number(double) |
| └─ weeklyShipmentList | 近7日配送总量列表 | array | DailyShipmentVO |
| │ └─ recordDate | 日期 | string(date) | string(date) |
| │ └─ shipmentWeight | 配送重量(吨) | number(double) | number(double) |
| └─ professionalShipmentList | 近7日各专业发运量列表 | array | ProfessionalShipmentVO |
| │ └─ professionName | 专业名称 | string | string |
| │ └─ shipmentWeight | 发运重量(吨) | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 发运管理统计信息
    "totalProductWeight": 2314.5, // 产品总量(吨)
    "totalShipmentWeight": 2286.4, // 发货总量(吨)
    "productInventory": 28.1, // 产品库存(吨)
    "completionProgress": 65.3, // 完成进度(百分比)
    "weeklyShipmentList": [ // 近7日配送总量列表
      {
        "recordDate": "", // 日期
        "shipmentWeight": 120.5 // 配送重量(吨)
      }
    ],
    "professionalShipmentList": [ // 近7日各专业发运量列表
      {
        "professionName": "桥梁", // 专业名称
        "shipmentWeight": 223365.2 // 发运重量(吨)
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
