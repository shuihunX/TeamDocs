# 平台-拌和站原材料消耗明细

**接口地址**：`/znjz/ibp-service/api/mixing/mixMaterialStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-拌和站原材料消耗明细

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| startTime | 开始时间 | body | false | string(date-time) | string(date-time) |
| endTime | 结束时间 | body | false | string(date-time) | string(date-time) |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |
| taskNo | 任务单号 | body | false | string | string |
| materialBaseName | 基础材料名称 | body | false | string | string |
| partName | 施工部位 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultTotalMaterialConsumptionVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 原材消耗 | TotalMaterialConsumptionVO | TotalMaterialConsumptionVO |
| └─ materialDetailList | 原材消耗统计 | array | MaterialDetailVO |
| │ └─ materialBaseName | 基础材料名称 | string | string |
| │ └─ setDosageTotal | 设定重量 | number | number |
| │ └─ consumeTotal | 实际消耗重量 | number | number |
| │ └─ errorValue | 误差 | number | number |
| │ └─ useRate | 消耗占比 | number | number |
| └─ mixMaterialConsumptionVOS | 不同任务原材消耗统计 | PageResultMixMaterialConsumptionVO | PageResultMixMaterialConsumptionVO |
| │ └─ records | 数据列表 | array | MixMaterialConsumptionVO |
| │ │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ │ └─ sectionName | 标段名称 | string | string |
| │ │ └─ taskNo | 任务单号 | string | string |
| │ │ └─ engineeringName | 工程名称 | string | string |
| │ │ └─ partName | 施工部位 | string | string |
| │ │ └─ materialDetailList |  | array | MaterialDetailVO |
| │ │ │ └─ materialBaseName | 基础材料名称 | string | string |
| │ │ │ └─ setDosageTotal | 设定重量 | number | number |
| │ │ │ └─ consumeTotal | 实际消耗重量 | number | number |
| │ │ │ └─ errorValue | 误差 | number | number |
| │ │ │ └─ useRate | 消耗占比 | number | number |
| │ └─ total | 总记录数 | integer(int64) | integer(int64) |
| │ └─ pageNum | 当前页码 | integer(int64) | integer(int64) |
| │ └─ pageSize | 每页数量 | integer(int64) | integer(int64) |
| │ └─ totalPages | 总页数 | integer(int64) | integer(int64) |
| │ └─ hasPrevious | 是否有上一页 | boolean | boolean |
| │ └─ hasNext | 是否有下一页 | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 原材消耗
    "materialDetailList": [ // 原材消耗统计
      {
        "materialBaseName": "", // 基础材料名称
        "setDosageTotal": 0, // 设定重量
        "consumeTotal": 0, // 实际消耗重量
        "errorValue": 0, // 误差
        "useRate": 0 // 消耗占比
      }
    ],
    "mixMaterialConsumptionVOS": { // 不同任务原材消耗统计
      "records": [ // 数据列表
        {
          "sectionId": 0, // 标段ID
          "projectId": 0, // 项目ID
          "sectionName": "", // 标段名称
          "taskNo": "", // 任务单号
          "engineeringName": "", // 工程名称
          "partName": "", // 施工部位
          "materialDetailList": [
            {
              "materialBaseName": "", // 基础材料名称
              "setDosageTotal": 0, // 设定重量
              "consumeTotal": 0, // 实际消耗重量
              "errorValue": 0, // 误差
              "useRate": 0 // 消耗占比
            }
          ]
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
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站总览>)
