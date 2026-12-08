# 日生产信息上传

**接口地址**：`/znjz/ibp-service/api/ssf/dailyProductionTaskUpload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：日生产信息上传

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | SsfDailyProductionDTO |
| └─ factoryCode | 钢构厂编码 |  | false | string | string |
| └─ taskOrderNo | 生产任务单号 |  | false | string | string |
| └─ processingDate | 加工日期 |  | false | string(date) | string(date) |
| └─ taskIsComplete | 任务是否全部完成 |  | false | integer(int32) | integer(int32) |
| └─ dailyProductionDetailList | 日生产任务详情列表 |  | false | array | DailyProductionDetailItemDTO |
| │ └─ componentTaskNo | 构件任务单号 |  | false | string | string |
| │ └─ componentCode | 构件编码 |  | false | string | string |
| │ └─ actualProductionCount | 实际生产量(件) |  | false | integer(int32) | integer(int32) |
| │ └─ dailyMaterialConsumptionList | 日生产料单消耗列表(半成品) |  | false | array | MaterialConsumptionItemDTO |
| │ │ └─ semiProductId | 半成品ID |  | false | string | string |
| │ │ └─ semiProductName | 半成品名称 |  | false | string | string |
| │ │ └─ consumptionCount | 消耗数 |  | false | integer(int32) | integer(int32) |
| │ └─ dailySemiProductProductionList | 日生产料单生产列表(半成品) |  | false | array | SemiProductProductionItemDTO |
| │ │ └─ semiProductId | 半成品ID |  | false | string | string |
| │ │ └─ semiProductName | 半成品名称 |  | false | string | string |
| │ │ └─ theoreticalWeight | 单个理论重量 |  | false | number(double) | number(double) |
| │ │ └─ actualProductionCount | 实际生产数 |  | false | integer(int32) | integer(int32) |
| │ └─ dailyRawMaterialConsumptionList | 日生产原材消耗列表 |  | false | array | RawMaterialConsumptionItemDTO |
| │ │ └─ batchNo | 批次号 |  | false | string | string |
| │ │ └─ specification | 规格 |  | false | string | string |
| │ │ └─ consumptionQuantity | 消耗量 |  | false | number(double) | number(double) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultBoolean |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": false
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂明细数据上传>)
