# 钢构厂生产任务

**接口地址**：`/znjz/ibp-service/api/ssf/special/productionTaskStatistics`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按构件任务明细查询计划、实际生产、半成品、原料消耗和发运数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| orderBy | 排序字段 | body | false | string | string |
| isAsc | 是否升序排序 | body | false | boolean | boolean |
| projectId | 项目ID | body | true | string | string |
| sectionId | 标段ID | body | false | string | string |
| sectionAreaCode | 钢构厂工区编码，不传时统计项目或标段下全部钢构厂 | body | false | string | string |
| taskStatus | 任务状态：0待生产，1已完成，2生产中 | body | false | integer(int32) | integer(int32) |
| engineeringMajor | 工程专业，取构件基本信息 ENGINEERING_MAJOR | body | false | string | string |
| productType | 产品类型，取构件基本信息 PRODUCT_TYPE | body | false | string | string |
| taskCreateStartDate | 任务创建开始日期 | body | false | string(date) | string(date) |
| taskCreateEndDate | 任务创建结束日期 | body | false | string(date) | string(date) |
| processingStartDate | 实际加工开始日期，按日生产明细 PROCESSING_DATE 筛选 | body | false | string(date) | string(date) |
| processingEndDate | 实际加工结束日期，按日生产明细 PROCESSING_DATE 筛选 | body | false | string(date) | string(date) |
| offset |  | body | false | integer(int64) | integer(int64) |
| taskCreateStartDateTime |  | body | false | string(date-time) | string(date-time) |
| taskCreateEndDateTimeExclusive |  | body | false | string(date-time) | string(date-time) |
| processingEndDateTimeExclusive |  | body | false | string(date-time) | string(date-time) |
| processingStartDateTime |  | body | false | string(date-time) | string(date-time) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSsfProductionTaskStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 钢构厂生产任务页面统计结果 | SsfProductionTaskStatisticsVO | SsfProductionTaskStatisticsVO |
| └─ pendingTaskCount | 待生产任务数，生产任务主表状态为0的任务数量 | integer(int32) | integer(int32) |
| └─ pendingComponentWeight | 待生产构件总量，生产任务主表状态为0的任务计划构件重量汇总，单位吨 | number(double) | number(double) |
| └─ processingTaskCount | 生产中任务数，生产任务主表状态为2的任务数量 | integer(int32) | integer(int32) |
| └─ processingComponentWeight | 生产中构件总量，生产任务主表状态为2的任务计划构件重量汇总，单位吨 | number(double) | number(double) |
| └─ taskPage | 生产任务汇总分页数据，一条生产任务主表记录对应一行 | PageResultSsfProductionTaskDetailVO | PageResultSsfProductionTaskDetailVO |
| │ └─ records | 数据列表 | array | SsfProductionTaskDetailVO |
| │ │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ │ └─ sectionName | 标段名称 | string | string |
| │ │ └─ sectionAreaCode | 钢构厂工区编码 | string | string |
| │ │ └─ sectionAreaName | 钢构厂工区名称 | string | string |
| │ │ └─ taskOrderNo | 生产任务单号 | string | string |
| │ │ └─ internalTaskNo | 内部任务编号 | string | string |
| │ │ └─ taskName | 生产任务名称 | string | string |
| │ │ └─ taskIsComplete | 任务状态：0待生产，1已完成，2生产中 | integer(int32) | integer(int32) |
| │ │ └─ taskCreateTime | 任务创建时间 | string(date-time) | string(date-time) |
| │ │ └─ componentTaskNo | 构件任务单号。生产任务汇总行不返回单个构件任务单号 | string | string |
| │ │ └─ componentTaskName | 构件任务名称。生产任务汇总行不返回单个构件任务名称 | string | string |
| │ │ └─ componentCode | 构件编码。生产任务汇总行不返回单个构件编码 | string | string |
| │ │ └─ componentName | 构件名称。生产任务汇总行不返回单个构件名称 | string | string |
| │ │ └─ engineeringMajor | 工程专业。仅用于筛选，生产任务汇总行不返回单个专业 | string | string |
| │ │ └─ productType | 产品类型。仅用于筛选，生产任务汇总行不返回单个产品类型 | string | string |
| │ │ └─ taskProgressRate | 任务进度，实际构件生产数量除以计划生产数量，百分比 | number(double) | number(double) |
| │ │ └─ plannedComponentCount | 计划构件生产数量，件 | integer(int32) | integer(int32) |
| │ │ └─ actualComponentCount | 实际构件生产数量，件，取日生产明细累计 | integer(int32) | integer(int32) |
| │ │ └─ plannedComponentWeight | 计划构件生产量，吨 | number(double) | number(double) |
| │ │ └─ actualComponentWeight | 实际构件生产量，吨，取日生产明细累计 | number(double) | number(double) |
| │ │ └─ processingStartDate | 首次实际加工日期 | string(date) | string(date) |
| │ │ └─ processingEndDate | 最近实际加工日期 | string(date) | string(date) |
| │ │ └─ plannedSemiProductCount | 计划半成品生产数量，件，取料单累计 | integer(int32) | integer(int32) |
| │ │ └─ actualSemiProductCount | 实际半成品生产数量，件，取日生产半成品累计 | integer(int32) | integer(int32) |
| │ │ └─ plannedSemiProductWeight | 计划半成品生产量，吨，取料单理论重量累计 | number(double) | number(double) |
| │ │ └─ actualSemiProductWeight | 实际半成品生产量，吨，取日生产半成品理论重量累计 | number(double) | number(double) |
| │ │ └─ rawMaterialConsumptionWeight | 原材料消耗量，吨，取日生产原材料消耗累计 | number(double) | number(double) |
| │ │ └─ shipmentWeight | 产品发运量，吨，取发运数据累计 | number(double) | number(double) |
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
  "data": { // 钢构厂生产任务页面统计结果
    "pendingTaskCount": 0, // 待生产任务数，生产任务主表状态为0的任务数量
    "pendingComponentWeight": 0, // 待生产构件总量，生产任务主表状态为0的任务计划构件重量汇总，单位吨
    "processingTaskCount": 0, // 生产中任务数，生产任务主表状态为2的任务数量
    "processingComponentWeight": 0, // 生产中构件总量，生产任务主表状态为2的任务计划构件重量汇总，单位吨
    "taskPage": { // 生产任务汇总分页数据，一条生产任务主表记录对应一行
      "records": [ // 数据列表
        {
          "sectionId": 0, // 标段ID
          "sectionName": "", // 标段名称
          "sectionAreaCode": "", // 钢构厂工区编码
          "sectionAreaName": "", // 钢构厂工区名称
          "taskOrderNo": "", // 生产任务单号
          "internalTaskNo": "", // 内部任务编号
          "taskName": "", // 生产任务名称
          "taskIsComplete": 0, // 任务状态：0待生产，1已完成，2生产中
          "taskCreateTime": "", // 任务创建时间
          "componentTaskNo": "", // 构件任务单号。生产任务汇总行不返回单个构件任务单号
          "componentTaskName": "", // 构件任务名称。生产任务汇总行不返回单个构件任务名称
          "componentCode": "", // 构件编码。生产任务汇总行不返回单个构件编码
          "componentName": "", // 构件名称。生产任务汇总行不返回单个构件名称
          "engineeringMajor": "", // 工程专业。仅用于筛选，生产任务汇总行不返回单个专业
          "productType": "", // 产品类型。仅用于筛选，生产任务汇总行不返回单个产品类型
          "taskProgressRate": 0, // 任务进度，实际构件生产数量除以计划生产数量，百分比
          "plannedComponentCount": 0, // 计划构件生产数量，件
          "actualComponentCount": 0, // 实际构件生产数量，件，取日生产明细累计
          "plannedComponentWeight": 0, // 计划构件生产量，吨
          "actualComponentWeight": 0, // 实际构件生产量，吨，取日生产明细累计
          "processingStartDate": "", // 首次实际加工日期
          "processingEndDate": "", // 最近实际加工日期
          "plannedSemiProductCount": 0, // 计划半成品生产数量，件，取料单累计
          "actualSemiProductCount": 0, // 实际半成品生产数量，件，取日生产半成品累计
          "plannedSemiProductWeight": 0, // 计划半成品生产量，吨，取料单理论重量累计
          "actualSemiProductWeight": 0, // 实际半成品生产量，吨，取日生产半成品理论重量累计
          "rawMaterialConsumptionWeight": 0, // 原材料消耗量，吨，取日生产原材料消耗累计
          "shipmentWeight": 0 // 产品发运量，吨，取发运数据累计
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
