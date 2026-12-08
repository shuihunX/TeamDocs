# 钢构厂生产任务上传

**接口地址**：`/znjz/ibp-service/api/ssf/productionTaskUpload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：钢构厂生产任务上传

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | SsfProductionTaskDTO |
| └─ factoryCode | 钢构厂编码 |  | false | string | string |
| └─ taskOrderNo | 生产任务单号 |  | false | string | string |
| └─ internalTaskNo | 内部任务编号 |  | false | string | string |
| └─ taskName | 任务名称 |  | false | string | string |
| └─ creator | 创建人 |  | false | string | string |
| └─ taskCreateTime | 任务创建时间 |  | false | string(date-time) | string(date-time) |
| └─ planStartTime | 计划开始时间 |  | false | string(date-time) | string(date-time) |
| └─ planCompleteTime | 计划完成时间 |  | false | string(date-time) | string(date-time) |
| └─ remark | 备注 |  | false | string | string |
| └─ uploadTime | 上传时间 |  | false | string(date-time) | string(date-time) |
| └─ materialDTOList |  |  | false | array | SsfTaskDetailDTO |
| │ └─ componentTaskNo | 构件任务单号 |  | false | string | string |
| │ └─ componentTaskName | 构件任务名称 |  | false | string | string |
| │ └─ componentCode | 构件编码 |  | false | string | string |
| │ └─ appearanceSize | 外观尺寸 |  | false | string | string |
| │ └─ planCount | 计划数(件) |  | false | integer(int32) | integer(int32) |
| │ └─ producedCount | 生产数(件) |  | false | integer(int32) | integer(int32) |
| │ └─ weight | 单个构件重量(kg) |  | false | number(double) | number(double) |
| │ └─ remark | 备注(节段号或单元号) |  | false | string | string |
| │ └─ materialInfoDTOList |  |  | false | array | SsfMaterialInfoDTO |
| │ │ └─ semiProductId | 半成品Id |  | false | string | string |
| │ │ └─ semiProductName | 半成品名称 |  | false | string | string |
| │ │ └─ theoreticalWeight | 单个理论重量 |  | false | number(double) | number(double) |
| │ │ └─ planTotalCount | 计划总数 |  | false | integer(int32) | integer(int32) |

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
