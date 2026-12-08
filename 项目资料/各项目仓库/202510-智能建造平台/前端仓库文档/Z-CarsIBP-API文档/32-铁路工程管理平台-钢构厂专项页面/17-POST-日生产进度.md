# 日生产进度

**接口地址**：`/znjz/ibp-service/api/ssf/special/dailyProductionProgressStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按实际加工日期查询生产任务的构件、半成品及原材料实际生产数据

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
| engineeringMajor | 工程专业，取构件基本信息ENGINEERING_MAJOR | body | false | string | string |
| productType | 产品类型，取构件基本信息PRODUCT_TYPE | body | false | string | string |
| processingStartDate | 加工开始日期 | body | false | string(date) | string(date) |
| processingEndDate | 加工结束日期 | body | false | string(date) | string(date) |
| offset |  | body | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSsfDailyProductionProgressStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 日生产进度页面统计结果 | SsfDailyProductionProgressStatisticsVO | SsfDailyProductionProgressStatisticsVO |
| └─ totalComponentProductionCount | 筛选范围内生产构件总数，件 | integer(int32) | integer(int32) |
| └─ totalComponentProductionWeight | 筛选范围内生产构件总量，吨 | number(double) | number(double) |
| └─ datePage | 按数据库实际加工日期分页的进度数据 | PageResultSsfDailyProductionProgressDateVO | PageResultSsfDailyProductionProgressDateVO |
| │ └─ records | 数据列表 | array | SsfDailyProductionProgressDateVO |
| │ │ └─ processingDate | 加工日期，仅返回数据库中实际存在日生产数据的日期 | string(date) | string(date) |
| │ │ └─ processingTaskCount | 当日加工生产任务数 | integer(int32) | integer(int32) |
| │ │ └─ componentProductionCount | 当日生产构件数，件 | integer(int32) | integer(int32) |
| │ │ └─ componentProductionWeight | 当日生产构件量，千克 | number(double) | number(double) |
| │ │ └─ semiProductProductionCount | 当日半成品生产数，件 | integer(int32) | integer(int32) |
| │ │ └─ semiProductProductionWeight | 当日半成品生产量，千克 | number(double) | number(double) |
| │ │ └─ semiProductConsumptionWeight | 当日半成品消耗量，千克 | number(double) | number(double) |
| │ │ └─ rawMaterialConsumptionQuantity | 当日原材料消耗量，吨 | number(double) | number(double) |
| │ │ └─ taskList | 该日期下的生产任务明细 | array | SsfDailyProductionProgressTaskVO |
| │ │ │ └─ sectionName | 所属标段 | string | string |
| │ │ │ └─ taskOrderNo | 生产任务单号 | string | string |
| │ │ │ └─ taskName | 生产任务名称 | string | string |
| │ │ │ └─ componentProductionCount | 当日生产构件数，件 | integer(int32) | integer(int32) |
| │ │ │ └─ componentProductionWeight | 当日生产构件量，千克 | number(double) | number(double) |
| │ │ │ └─ semiProductProductionCount | 当日半成品生产数，件 | integer(int32) | integer(int32) |
| │ │ │ └─ semiProductProductionWeight | 当日半成品生产量，千克 | number(double) | number(double) |
| │ │ │ └─ semiProductConsumptionWeight | 当日半成品消耗量，千克 | number(double) | number(double) |
| │ │ │ └─ rawMaterialConsumptionQuantity | 当日原材料消耗量，吨 | number(double) | number(double) |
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
  "data": { // 日生产进度页面统计结果
    "totalComponentProductionCount": 0, // 筛选范围内生产构件总数，件
    "totalComponentProductionWeight": 0, // 筛选范围内生产构件总量，吨
    "datePage": { // 按数据库实际加工日期分页的进度数据
      "records": [ // 数据列表
        {
          "processingDate": "", // 加工日期，仅返回数据库中实际存在日生产数据的日期
          "processingTaskCount": 0, // 当日加工生产任务数
          "componentProductionCount": 0, // 当日生产构件数，件
          "componentProductionWeight": 0, // 当日生产构件量，千克
          "semiProductProductionCount": 0, // 当日半成品生产数，件
          "semiProductProductionWeight": 0, // 当日半成品生产量，千克
          "semiProductConsumptionWeight": 0, // 当日半成品消耗量，千克
          "rawMaterialConsumptionQuantity": 0, // 当日原材料消耗量，吨
          "taskList": [ // 该日期下的生产任务明细
            {
              "sectionName": "", // 所属标段
              "taskOrderNo": "", // 生产任务单号
              "taskName": "", // 生产任务名称
              "componentProductionCount": 0, // 当日生产构件数，件
              "componentProductionWeight": 0, // 当日生产构件量，千克
              "semiProductProductionCount": 0, // 当日半成品生产数，件
              "semiProductProductionWeight": 0, // 当日半成品生产量，千克
              "semiProductConsumptionWeight": 0, // 当日半成品消耗量，千克
              "rawMaterialConsumptionQuantity": 0 // 当日原材料消耗量，吨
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

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)
