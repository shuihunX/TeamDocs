# 发运数据上传

**接口地址**：`/znjz/ibp-service/api/ssf/shipmentDataUpload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：发运数据上传

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | SsfShipmentDataDTO |
| └─ factoryCode | 钢构厂编码 |  | false | string | string |
| └─ componentTaskNo | 构件生产任务编码 |  | false | string | string |
| └─ deliveryOrderNo | 发货单号 |  | false | string | string |
| └─ receiptAddress | 收货地址 |  | false | string | string |
| └─ shipmentQuantity | 发货数量 |  | false | integer(int32) | integer(int32) |
| └─ shipmentWeight | 发货重量 |  | false | number(double) | number(double) |
| └─ shipmentTime | 发货时间 |  | false | string(date) | string(date) |
| └─ signStatus | 签收状态 |  | false | string | string |
| └─ uploadTime | 上传时间 |  | false | string(date-time) | string(date-time) |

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
