# 原料管理上传

**接口地址**：`/znjz/ibp-service/api/ssf/materialUpload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：原料管理上传

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | SsfRawMaterialDTO |
| └─ factoryCode | 钢构厂编码 |  | false | string | string |
| └─ type | 类型(1-入库,2-出库) |  | false | integer(int32) | integer(int32) |
| └─ outboundDesc | 出库说明(1-废料处置,2-其他) |  | false | string | string |
| └─ batchNo | 批次号 |  | false | string | string |
| └─ rawMaterialType | 原料类型 |  | false | string | string |
| └─ rawMaterialSpec | 原料规格 |  | false | string | string |
| └─ rawMaterialName | 原料名称 |  | false | string | string |
| └─ unit | 计量单位 |  | false | string | string |
| └─ quantity | 计量数量 |  | false | number(double) | number(double) |
| └─ weight | 重量(吨) |  | false | number(double) | number(double) |
| └─ recordDate | 日期 |  | false | string(date) | string(date) |
| └─ remark | 备注 |  | false | string | string |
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
