# 构件信息上传

**接口地址**：`/znjz/ibp-service/api/ssf/componentInfoUpload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：构件信息上传

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | SsfComponentInfoDTO |
| └─ factoryCode | 钢构厂编码 |  | false | string | string |
| └─ engineeringMajor | 工程专业 |  | false | integer(int32) | integer(int32) |
| └─ productType | 产品类型 |  | false | integer(int32) | integer(int32) |
| └─ componentType | 构件类型 |  | false | integer(int32) | integer(int32) |
| └─ componentCode | 构件编码 |  | false | string | string |
| └─ componentName | 构件名称 |  | false | string | string |
| └─ specification | 规格 |  | false | string | string |
| └─ designWeight | 设计量(吨) |  | false | number(double) | number(double) |
| └─ designLength | 设计长度(米) |  | false | number(double) | number(double) |
| └─ uploadTime | 上传时间 |  | false | string(date-time) | string(date-time) |
| └─ semiProductList | 半成品列表 |  | false | array | SemiProductItemDTO |
| │ └─ semiProductId | 半成品Id |  | false | string | string |
| │ └─ semiProductName | 半成品名称 |  | false | string | string |
| │ └─ rawMaterialSpec | 原材规格 |  | false | string | string |
| │ └─ semiProductDrawing | 半成品简图 |  | false | string | string |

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
