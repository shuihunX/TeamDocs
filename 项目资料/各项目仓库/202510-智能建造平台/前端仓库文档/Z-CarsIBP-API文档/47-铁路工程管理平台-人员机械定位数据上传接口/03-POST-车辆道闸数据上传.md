# 车辆道闸数据上传

**接口地址**：`/znjz/ibp-service/api/machine/plate/upload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：车辆道闸数据上传，根据设备ID反查工点校验权限

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | MachineVehicleGateDTO |
| └─ deviceId | 车道闸机ID，来自终端注册 |  | false | string | string |
| └─ siteId | 工点ID |  | false | string | string |
| └─ machineId | 车辆ID，来自机械设备管理里面对应的设备 |  | false | string | string |
| └─ cardNo | 定位卡号 |  | false | string | string |
| └─ plateNo | 车牌号 |  | false | string | string |
| └─ recordType | 记录类型，1：刷卡数据，2：人脸数据 |  | false | integer(int32) | integer(int32) |
| └─ facebin | 人脸图片(Base64编码) |  | false | string | string |
| └─ inOutType | 进出类型：1、进，2、出 |  | false | integer(int32) | integer(int32) |
| └─ updateTime | 出入场时间 |  | false | string(date-time) | string(date-time) |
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
