# 分页查询设备心跳数据

**接口地址**：`/znjz/ibp-service/api/machine/heartbeat/page`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：分页查询设备心跳数据，支持时间区间查询

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| startTime | 开始时间 | body | false | string(date-time) | string(date-time) |
| endTime | 结束时间 | body | false | string(date-time) | string(date-time) |
| projectId | 项目 ID | body | false | string | string |
| sectionId | 标段 ID | body | false | string | string |
| siteId | 工点 ID | body | false | string | string |
| deviceId | 设备唯一识别码 | body | false | string | string |
| deviceType | 设备类型 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultMachineDeviceHeartbeatVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultMachineDeviceHeartbeatVO | PageResultMachineDeviceHeartbeatVO |
| └─ records | 数据列表 | array | MachineDeviceHeartbeatVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ siteId | 工点ID | integer(int64) | integer(int64) |
| │ └─ deviceId | 设备ID，为3.1终端平台设备注册里面返回的对应Id | string | string |
| │ └─ onlineState | 设备在线状态(1在线，2离线) | integer(int32) | integer(int32) |
| │ └─ produceTime | 采集时间 yyyy-MM-dd HH:mm:ss | string(date-time) | string(date-time) |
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
        "createTime": "", // 创建时间
        "updateTime": "", // 修改时间
        "id": 0, // 主键ID
        "projectId": 0, // 项目ID
        "sectionId": 0, // 标段ID
        "siteId": 0, // 工点ID
        "deviceId": "", // 设备ID，为3.1终端平台设备注册里面返回的对应Id
        "onlineState": 0, // 设备在线状态(1在线，2离线)
        "produceTime": "" // 采集时间 yyyy-MM-dd HH:mm:ss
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

[返回目录](<../目录.md#tag-铁路工程管理平台-人员机械定位数据上传接口>)
