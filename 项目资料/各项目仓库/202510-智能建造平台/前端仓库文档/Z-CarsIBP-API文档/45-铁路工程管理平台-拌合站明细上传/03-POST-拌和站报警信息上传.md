# 拌和站报警信息上传

**接口地址**：`/znjz/ibp-service/api/mix/alarmDetailUpload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：拌和站报警信息上传

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | MixAlarmDetailsDTO |
| └─ id | 报警ID |  | false | string | string |
| └─ taskNo | 任务编号 |  | false | string | string |
| └─ taskStatus | 任务状态 |  | false | integer(int32) | integer(int32) |
| └─ taskStatusStr | 状态名称 |  | false | string | string |
| └─ sectionID | 拌和站标段ID |  | false | string | string |
| └─ sectionAreaId | 拌和站区域ID |  | false | string | string |
| └─ warnLevel | 报警级别 |  | false | integer(int32) | integer(int32) |
| └─ warnType | 报警类型 |  | false | integer(int32) | integer(int32) |
| └─ isDisposed | 是否处置 |  | false | integer(int32) | integer(int32) |
| └─ disposedTime | 处置时间(yyyy-MM-dd HH:mm:ss) |  | false | string(date-time) | string(date-time) |
| └─ productionTime | 生产时间(yyyy-MM-dd HH:mm:ss) |  | false | string(date-time) | string(date-time) |
| └─ acquisitionTime | 采集时间(yyyy-MM-dd HH:mm:ss) |  | false | string(date-time) | string(date-time) |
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

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站明细上传>)
