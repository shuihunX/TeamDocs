# 设备心跳

**接口地址**：`/znjz/ibp-service/api/machine/heartBeat`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：设备心跳,便于识别设备是否在线

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | MachineDeviceHeartbeatDTO |
| └─ deviceId | 设备ID，为3.1终端平台设备注册里面返回的对应Id |  | true | string | string |
| └─ onlineState | 设备在线状态(1在线，2离线) |  | true | integer(int32) | integer(int32) |
| └─ produceTime | 采集时间 yyyy-MM-dd HH:mm:ss |  | true | string(date-time) | string(date-time) |
| └─ sourceSys | 来源系统 |  | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultString |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": ""
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员机械定位数据上传接口>)
