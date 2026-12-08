# 发运数据分页查询

**接口地址**：`/znjz/ibp-service/api/ssf/special/shipmentDataPage`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按项目ID、标段ID、签收状态及发货日期范围筛选，不包含工程专业

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| orderBy | 排序字段 | body | false | string | string |
| isAsc | 是否升序排序 | body | false | boolean | boolean |
| projectId | 项目ID | body | true | string | string |
| sectionId | 标段ID | body | false | string | string |
| signStatus | 签收状态，传“全部”或不传时不筛选 | body | false | string | string |
| shipmentStartDate | 发货开始日期 | body | false | string(date) | string(date) |
| shipmentEndDate | 发货结束日期 | body | false | string(date) | string(date) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultSsfShipmentDataPageVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultSsfShipmentDataPageVO | PageResultSsfShipmentDataPageVO |
| └─ records | 数据列表 | array | SsfShipmentDataPageVO |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ deliveryOrderNo | 发货单号 | string | string |
| │ └─ shipmentTime | 发货日期 | string(date) | string(date) |
| │ └─ receiptAddress | 收货地址 | string | string |
| │ └─ shipmentQuantity | 构件件数 | integer(int32) | integer(int32) |
| │ └─ shipmentWeight | 发货重量，单位：吨 | number(double) | number(double) |
| │ └─ signStatus | 签收状态 | string | string |
| └─ total | 总记录数 | integer(int64) | integer(int64) |
| └─ pageNum | 当前页码 | integer(int64) | integer(int64) |
| └─ pageSize | 每页数量 | integer(int64) | integer(int64) |
| └─ totalPages | 总页数 | integer(int64) | integer(int64) |
| └─ hasPrevious | 是否有上一页 | boolean | boolean |
| └─ hasNext | 是否有下一页 | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页响应结果
    "records": [ // 数据列表
      {
        "sectionName": "", // 标段名称
        "deliveryOrderNo": "", // 发货单号
        "shipmentTime": "", // 发货日期
        "receiptAddress": "", // 收货地址
        "shipmentQuantity": 0, // 构件件数
        "shipmentWeight": 0, // 发货重量，单位：吨
        "signStatus": "" // 签收状态
      }
    ],
    "total": 0, // 总记录数
    "pageNum": 0, // 当前页码
    "pageSize": 0, // 每页数量
    "totalPages": 0, // 总页数
    "hasPrevious": false, // 是否有上一页
    "hasNext": false // 是否有下一页
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
