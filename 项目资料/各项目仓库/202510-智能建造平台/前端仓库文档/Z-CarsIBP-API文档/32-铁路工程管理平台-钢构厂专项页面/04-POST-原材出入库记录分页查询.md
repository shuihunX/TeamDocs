# 原材出入库记录分页查询

**接口地址**：`/znjz/ibp-service/api/ssf/special/rawMaterialInOutRecordPage`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按标段、出入库类型、原料类型、原料名称或批次号及日期范围筛选

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| orderBy | 排序字段 | body | false | string | string |
| isAsc | 是否升序排序 | body | false | boolean | boolean |
| projectId | 项目ID | body | true | string | string |
| sectionId | 标段ID | body | false | string | string |
| sectionAreaCode | 钢构厂工区编码，用于页面上下文限定 | body | false | string | string |
| type | 出入库类型：1-入库，2-出库；传空或“全部”时不筛选 | body | false | integer(int32) | integer(int32) |
| rawMaterialType | 原料类型，传“全部”或不传时不筛选 | body | false | string | string |
| keyword | 原料名称或批次号，支持模糊查询 | body | false | string | string |
| recordStartDate | 出入库开始日期 | body | false | string(date) | string(date) |
| recordEndDate | 出入库结束日期 | body | false | string(date) | string(date) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultSsfRawMaterialInOutRecordVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultSsfRawMaterialInOutRecordVO | PageResultSsfRawMaterialInOutRecordVO |
| └─ records | 数据列表 | array | SsfRawMaterialInOutRecordVO |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ batchNo | 批次号 | string | string |
| │ └─ recordDate | 出入库日期 | string(date) | string(date) |
| │ └─ type | 出入库类型：1-入库，2-出库 | integer(int32) | integer(int32) |
| │ └─ typeName | 出入库类型名称 | string | string |
| │ └─ rawMaterialName | 原料名称 | string | string |
| │ └─ rawMaterialType | 原料类型 | string | string |
| │ └─ rawMaterialSpec | 原材规格 | string | string |
| │ └─ unit | 计量单位 | string | string |
| │ └─ quantity | 计量数量，出入库均以正数展示 | number(double) | number(double) |
| │ └─ weight | 出入库重量，吨，出入库均以正数展示 | number(double) | number(double) |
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
        "sectionId": 0, // 标段ID
        "sectionName": "", // 标段名称
        "batchNo": "", // 批次号
        "recordDate": "", // 出入库日期
        "type": 0, // 出入库类型：1-入库，2-出库
        "typeName": "", // 出入库类型名称
        "rawMaterialName": "", // 原料名称
        "rawMaterialType": "", // 原料类型
        "rawMaterialSpec": "", // 原材规格
        "unit": "", // 计量单位
        "quantity": 0, // 计量数量，出入库均以正数展示
        "weight": 0 // 出入库重量，吨，出入库均以正数展示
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
