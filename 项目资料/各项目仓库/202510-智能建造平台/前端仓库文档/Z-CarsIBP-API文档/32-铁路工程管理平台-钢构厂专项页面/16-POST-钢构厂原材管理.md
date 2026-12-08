# 钢构厂原材管理

**接口地址**：`/znjz/ibp-service/api/ssf/special/materialInventoryStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：钢构厂原料进销存

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |
| sectionAreaCode | 钢构厂工区编码，不传时统计项目或标段下全部钢构厂 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSsfRawMaterialInventoryVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 原材进销存统计信息 | SsfRawMaterialInventoryVO | SsfRawMaterialInventoryVO |
| └─ totalInboundWeight | 累计进料重量(吨) | number(double) | number(double) |
| └─ totalOutboundWeight | 累计出料重量(吨) | number(double) | number(double) |
| └─ currentInventoryWeight | 当前库存重量(吨) | number(double) | number(double) |
| └─ stockDistributionList | 各类原材库存分布列表 | array | StockDistributionVO |
| │ └─ rawMaterialType | 原料类型 | string | string |
| │ └─ stockWeight | 库存重量(吨) | number(double) | number(double) |
| │ └─ percentage | 占比(百分比) | number(double) | number(double) |
| └─ weeklyInOutList | 近7日原材进销列表 | array | DailyInOutVO |
| │ └─ recordDate | 日期 | string(date) | string(date) |
| │ └─ inboundWeight | 进料重量(吨) | number(double) | number(double) |
| │ └─ outboundWeight | 出料重量(吨) | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 原材进销存统计信息
    "totalInboundWeight": 8363.6, // 累计进料重量(吨)
    "totalOutboundWeight": 6571.5, // 累计出料重量(吨)
    "currentInventoryWeight": 1792.1, // 当前库存重量(吨)
    "stockDistributionList": [ // 各类原材库存分布列表
      {
        "rawMaterialType": "钢筋", // 原料类型
        "stockWeight": 209.01, // 库存重量(吨)
        "percentage": 11.66 // 占比(百分比)
      }
    ],
    "weeklyInOutList": [ // 近7日原材进销列表
      {
        "recordDate": "", // 日期
        "inboundWeight": 118.36, // 进料重量(吨)
        "outboundWeight": 95.28 // 出料重量(吨)
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
