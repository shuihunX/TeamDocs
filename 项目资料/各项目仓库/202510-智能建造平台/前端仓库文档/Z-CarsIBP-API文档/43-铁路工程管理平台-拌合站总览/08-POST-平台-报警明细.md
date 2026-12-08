# 平台-报警明细

**接口地址**：`/znjz/ibp-service/api/mixing/alarmDetails`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-报警明细

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| startTime | 开始时间 | body | false | string(date-time) | string(date-time) |
| endTime | 结束时间 | body | false | string(date-time) | string(date-time) |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |
| warnLevel | 报警级别 (初级1,中级2,高级3,时间11) | body | false | integer(int32) | integer(int32) |
| warnType | 报警类型( 盘1，整车2，时间3) | body | false | integer(int32) | integer(int32) |
| taskNo | 任务单号 | body | false | string | string |
| isDisposed | 是否处置(0未处置、1处置) | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultMixAlarmDetailsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultMixAlarmDetailsVO | PageResultMixAlarmDetailsVO |
| └─ records | 数据列表 | array | MixAlarmDetailsVO |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ taskNo | 任务编号 | string | string |
| │ └─ engineeringName | 工程名称 | string | string |
| │ └─ partName | 工程部位 | string | string |
| │ └─ strengthGrade | 强度等级 | string | string |
| │ └─ taskStatus | 任务状态 | integer(int32) | integer(int32) |
| │ └─ taskStatusStr | 状态名称 | string | string |
| │ └─ sectionIdStr | 标段ID | string | string |
| │ └─ sectionAreaId | 拌和站ID | string | string |
| │ └─ warnLevel | 报警级别 | integer(int32) | integer(int32) |
| │ └─ warnType | 报警类型 | integer(int32) | integer(int32) |
| │ └─ isDisposed | 是否处置 | integer(int32) | integer(int32) |
| │ └─ disposedTime | 处置时间(yyyy-MM-dd HH:mm:ss) | string(date-time) | string(date-time) |
| │ └─ productionTime | 生产时间(yyyy-MM-dd HH:mm:ss) | string(date-time) | string(date-time) |
| │ └─ acquisitionTime | 采集时间(yyyy-MM-dd HH:mm:ss) | string(date-time) | string(date-time) |
| │ └─ uploadTime | 上传时间 | string(date-time) | string(date-time) |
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
        "id": 0, // 主键ID
        "sectionId": 0, // 标段ID
        "projectId": 0, // 项目ID
        "sectionName": "", // 标段名称
        "taskNo": "", // 任务编号
        "engineeringName": "", // 工程名称
        "partName": "", // 工程部位
        "strengthGrade": "", // 强度等级
        "taskStatus": 0, // 任务状态
        "taskStatusStr": "", // 状态名称
        "sectionIdStr": "", // 标段ID
        "sectionAreaId": "", // 拌和站ID
        "warnLevel": 0, // 报警级别
        "warnType": 0, // 报警类型
        "isDisposed": 0, // 是否处置
        "disposedTime": "", // 处置时间(yyyy-MM-dd HH:mm:ss)
        "productionTime": "", // 生产时间(yyyy-MM-dd HH:mm:ss)
        "acquisitionTime": "", // 采集时间(yyyy-MM-dd HH:mm:ss)
        "uploadTime": "" // 上传时间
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

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站总览>)
